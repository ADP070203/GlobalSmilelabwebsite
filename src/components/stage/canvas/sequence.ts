import { FRAME_COUNT, frameUrl, type FrameSet } from "./frames";

type Drawable = ImageBitmap | HTMLImageElement;

/** Frames that stay decoded for good, so there is always something near to draw. */
const KEEP_EVERY = 12;
/** Other decoded frames kept around the current position. */
const CACHE_LIMIT = 18;
const PARALLEL_DOWNLOADS = 4;

/**
 * Plays the pre-rendered story sequence on a 2D canvas.
 *
 * Downloads are kept as compressed blobs (about 3 MB desktop, 1.6 MB mobile).
 * Frames are decoded off the main thread with createImageBitmap, cropped to
 * the strip that holds the object, and only a small window around the
 * current position stays decoded, so memory stays low on phones. Whatever is
 * asked for, the nearest decoded frame is drawn at once; scrolling never waits.
 */
export class SequencePlayer {
  private readonly ctx: CanvasRenderingContext2D | null;
  private readonly blobs: (Blob | null)[] = new Array(FRAME_COUNT).fill(null);
  private readonly decoded = new Map<number, Drawable>();
  private readonly decoding = new Set<number>();
  private readonly requested = new Set<number>();
  private queue: number[] = [];
  private downloads = 0;
  private target = 0;
  private drawn = -1;
  private dirty = true;
  private disposed = false;

  constructor(
    private readonly canvas: HTMLCanvasElement,
    private readonly set: FrameSet,
    private readonly onFirstDraw: () => void,
  ) {
    this.ctx = canvas.getContext("2d");
    this.enqueue([0]);
  }

  /** Coarse pass first (every eighth frame), then the rest by halving. */
  loadRest(full: boolean): void {
    const order: number[] = [];
    const seen = new Set<number>([0]);
    const add = (i: number) => {
      if (i >= 0 && i < FRAME_COUNT && !seen.has(i)) {
        seen.add(i);
        order.push(i);
      }
    };
    for (let i = 8; i < FRAME_COUNT; i += 8) add(i);
    add(FRAME_COUNT - 1);
    if (full) {
      for (const step of [4, 2, 1]) for (let i = step; i < FRAME_COUNT; i += step) add(i);
    }
    this.enqueue(order);
  }

  /** Story progress 0 to 1. */
  setProgress(progress: number): void {
    const index = Math.min(FRAME_COUNT - 1, Math.max(0, Math.round(progress * (FRAME_COUNT - 1))));
    if (index === this.target) return;
    const direction = index > this.target ? 1 : -1;
    this.target = index;
    this.dirty = true;
    // Decode what is about to be needed, in the direction of travel.
    for (const offset of [0, direction, 2 * direction, 3 * direction, -direction]) this.decode(index + offset);
  }

  /** Match the backing store to the element. Returns true if it changed. */
  resize(cssWidth: number, cssHeight: number, pixelRatio: number): boolean {
    const width = Math.max(1, Math.round(cssWidth * pixelRatio));
    const height = Math.max(1, Math.round(cssHeight * pixelRatio));
    if (this.canvas.width === width && this.canvas.height === height) return false;
    this.canvas.width = width;
    this.canvas.height = height;
    this.dirty = true;
    this.drawn = -1;
    return true;
  }

  /** Draw if the frame to show or the size has changed. Cheap to call every frame. */
  draw(): void {
    if (!this.dirty || !this.ctx) return;
    const index = this.nearestDecoded();
    if (index < 0) return;
    this.dirty = index !== this.target; // stay dirty until the exact frame arrives
    if (index === this.drawn) return;
    const image = this.decoded.get(index)!;
    const { width: cw, height: ch } = this.canvas;
    const { set } = this;
    // Fit to the canvas height, centred. The source is the centre strip.
    const scale = ch / set.height;
    const sx = image instanceof HTMLImageElement ? (set.width - set.cropWidth) / 2 : 0;
    const dw = set.cropWidth * scale;
    this.ctx.clearRect(0, 0, cw, ch);
    this.ctx.imageSmoothingQuality = "high";
    this.ctx.drawImage(image, sx, 0, set.cropWidth, set.height, (cw - dw) / 2, 0, dw, ch);
    const first = this.drawn < 0;
    this.drawn = index;
    if (first) this.onFirstDraw();
  }

  dispose(): void {
    this.disposed = true;
    this.queue = [];
    for (const image of this.decoded.values()) if ("close" in image) image.close();
    this.decoded.clear();
  }

  private enqueue(indices: number[]): void {
    for (const i of indices) {
      if (this.requested.has(i)) continue;
      this.requested.add(i);
      this.queue.push(i);
    }
    this.pump();
  }

  private pump(): void {
    while (!this.disposed && this.downloads < PARALLEL_DOWNLOADS && this.queue.length > 0) {
      const index = this.queue.shift()!;
      this.downloads++;
      fetch(frameUrl(this.set, index))
        .then((response) => (response.ok ? response.blob() : Promise.reject(new Error(String(response.status)))))
        .then((blob) => {
          if (this.disposed) return;
          this.blobs[index] = blob;
          const near = Math.abs(index - this.target) <= 3;
          // Until the fine frames exist, every arrival may be the nearest one.
          if (near || this.isKept(index) || this.decoded.size < 4) this.decode(index);
          else if (this.nearestDecoded() !== this.target) this.decode(index);
        })
        .catch(() => {
          /* A missing frame is simply never drawn; its neighbours stand in. */
        })
        .finally(() => {
          this.downloads--;
          this.pump();
        });
    }
  }

  private isKept(index: number): boolean {
    return index % KEEP_EVERY === 0 || index === FRAME_COUNT - 1;
  }

  private decode(index: number): void {
    if (index < 0 || index >= FRAME_COUNT) return;
    const blob = this.blobs[index];
    if (!blob || this.decoded.has(index) || this.decoding.has(index)) return;
    this.decoding.add(index);
    const { set } = this;
    const done = (image: Drawable | null) => {
      this.decoding.delete(index);
      if (!image) return;
      if (this.disposed) {
        if ("close" in image) image.close();
        return;
      }
      this.decoded.set(index, image);
      this.evict();
      this.dirty = true;
    };
    if (typeof createImageBitmap === "function") {
      createImageBitmap(blob, (set.width - set.cropWidth) / 2, 0, set.cropWidth, set.height)
        .then(done)
        .catch(() => this.decodeWithImage(blob, done));
    } else {
      this.decodeWithImage(blob, done);
    }
  }

  private decodeWithImage(blob: Blob, done: (image: Drawable | null) => void): void {
    const url = URL.createObjectURL(blob);
    const image = new Image();
    image.decoding = "async";
    image.src = url;
    image
      .decode()
      .then(() => done(image))
      .catch(() => done(null))
      .finally(() => URL.revokeObjectURL(url));
  }

  /** Drop the decoded frames furthest from the current position. */
  private evict(): void {
    const loose = [...this.decoded.keys()].filter((i) => !this.isKept(i));
    if (loose.length <= CACHE_LIMIT) return;
    loose.sort((a, b) => Math.abs(b - this.target) - Math.abs(a - this.target));
    for (const index of loose.slice(0, loose.length - CACHE_LIMIT)) {
      const image = this.decoded.get(index);
      if (image && "close" in image) image.close();
      this.decoded.delete(index);
      if (index === this.drawn) this.drawn = -1;
    }
  }

  private nearestDecoded(): number {
    if (this.decoded.has(this.target)) return this.target;
    for (let d = 1; d < FRAME_COUNT; d++) {
      if (this.decoded.has(this.target - d)) return this.target - d;
      if (this.decoded.has(this.target + d)) return this.target + d;
    }
    return -1;
  }
}
