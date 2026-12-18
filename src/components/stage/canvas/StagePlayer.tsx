"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { stageProgress } from "@/lib/stageProgress";
import { DESKTOP_SET_MIN_WIDTH, FRAME_SETS } from "./frames";
import type { HeroScene } from "./heroScene";
import { SequencePlayer } from "./sequence";

const REDUCED = "(prefers-reduced-motion: reduce)";
/** Hero idle: the light turns plus and minus 4 degrees on a 16 second sine. */
const DRIFT_AMPLITUDE = (4 * Math.PI) / 180;
const DRIFT_PERIOD = 16;
const LIVE_FADE_MS = 900;
const LIVE_FRAME_MS = 1000 / 30;

const LAYER: CSSProperties = {
  position: "absolute",
  inset: 0,
  width: "100%",
  height: "100%",
  display: "block",
  visibility: "hidden",
};

const clamp01 = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);
const smoothstep = (a: number, b: number, x: number) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};

interface NetworkInformation {
  saveData?: boolean;
  effectiveType?: string;
}

function dataSaver(): boolean {
  const connection = (navigator as Navigator & { connection?: NetworkInformation }).connection;
  return Boolean(connection?.saveData) || /(^|-)2g$/.test(connection?.effectiveType ?? "");
}

/** Devices that get the live WebGL hero: wide, mouse-driven, not on data saver. */
function desktopClass(): boolean {
  const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
  return (
    window.innerWidth >= 1024 &&
    matchMedia("(hover: hover) and (pointer: fine)").matches &&
    (memory === undefined || memory >= 4) &&
    !dataSaver()
  );
}

/** Run once the page has loaded and the main thread is idle. */
function whenInteractive(run: () => void): () => void {
  let idle = 0;
  let timer = 0;
  const schedule = () => {
    if (typeof requestIdleCallback === "function") idle = requestIdleCallback(run, { timeout: 2000 });
    else timer = window.setTimeout(run, 300);
  };
  if (document.readyState === "complete") schedule();
  else window.addEventListener("load", schedule, { once: true });
  return () => {
    window.removeEventListener("load", schedule);
    if (idle) cancelIdleCallback(idle);
    if (timer) clearTimeout(timer);
  };
}

/**
 * Client side of the stage canvas. Draws the story sequence for the value in
 * `stageProgress.story`, and on desktop-class devices runs the live hero
 * scene while `stageProgress.hero` is near 0. Nothing here sets React state:
 * one requestAnimationFrame loop reads the shared object, and it only runs
 * while the stage is on screen and the tab is visible.
 */
export function StagePlayer() {
  const sequenceRef = useRef<HTMLCanvasElement>(null);
  const liveRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const sequenceCanvas = sequenceRef.current;
    const liveCanvas = liveRef.current;
    const root = sequenceCanvas?.parentElement;
    const frameImage = root?.querySelector<HTMLImageElement>("[data-stage-frame]");
    if (!sequenceCanvas || !liveCanvas || !root || !frameImage) return;

    const reduced = matchMedia(REDUCED);
    let stop: (() => void) | null = null;

    const start = () => {
      // Chosen once: a rotation or resize never makes the other set download.
      const set = window.innerWidth >= DESKTOP_SET_MIN_WIDTH ? FRAME_SETS.desktop : FRAME_SETS.mobile;
      let liveState = "";
      // The sequence canvas takes over from the image once it has drawn.
      const player = new SequencePlayer(sequenceCanvas, set, () => {
        root.dataset.sequence = "on";
        sequenceCanvas.style.visibility = liveState === "solid" ? "hidden" : "visible";
        frameImage.style.visibility = "hidden";
      });

      let live: HeroScene | null = null;
      let liveReadyAt = 0;
      let lastLiveRender = 0;
      let driftClock = 0;
      let lastTime = 0;
      let disposed = false;
      let onScreen = true;
      let raf = 0;
      let width = 0;
      let height = 0;

      const pixelRatio = () => Math.min(window.devicePixelRatio || 1, 2);
      // The live scene is supersampled a little on 1x screens, where fine edges would otherwise alias.
      const livePixelRatio = () => Math.max(1.5, pixelRatio());
      const measure = () => {
        const box = root.getBoundingClientRect();
        if (box.width < 1 || box.height < 1) return;
        width = box.width;
        height = box.height;
        player.resize(width, height, pixelRatio());
        live?.resize(width, height, livePixelRatio());
        lastLiveRender = 0;
      };

      const setLive = (state: string, opacity: number) => {
        if (state !== liveState) {
          liveState = state;
          if (state) root.dataset.live = state;
          else delete root.dataset.live;
          liveCanvas.style.visibility = state ? "visible" : "hidden";
          // Fully opaque live scene: hide the identical frame under it, so
          // anti-aliased edges are not drawn twice.
          if (root.dataset.sequence === "on") sequenceCanvas.style.visibility = state === "solid" ? "hidden" : "visible";
        }
        liveCanvas.style.opacity = opacity.toFixed(3);
      };

      const frame = (time: number) => {
        raf = 0;
        if (disposed) return;
        const dt = lastTime ? Math.min(100, time - lastTime) : 0;
        lastTime = time;

        player.setProgress(stageProgress.story);
        player.draw();

        if (live) {
          const hero = stageProgress.hero;
          // The drift eases to zero as the hero scrolls away; then the scene
          // matches sequence frame 0 and can cross-fade back to it unseen.
          // The story now starts at hero 0.45, so the live scene is gone by then.
          const amplitude = 1 - smoothstep(0.03, 0.3, hero);
          const fadeIn = clamp01((time - liveReadyAt) / LIVE_FADE_MS);
          const opacity = fadeIn * (1 - smoothstep(0.3, 0.43, hero));
          if (opacity <= 0.001) {
            setLive("", 0);
          } else {
            driftClock += dt / 1000;
            if (time - lastLiveRender >= LIVE_FRAME_MS - 1) {
              lastLiveRender = time;
              live.render(DRIFT_AMPLITUDE * amplitude * Math.sin((driftClock / DRIFT_PERIOD) * Math.PI * 2));
            }
            setLive(opacity >= 0.999 ? "solid" : "on", opacity);
          }
        }
        loop();
      };
      const loop = () => {
        if (!raf && !disposed && onScreen && !document.hidden) raf = requestAnimationFrame(frame);
      };
      const wake = () => {
        lastTime = 0;
        loop();
      };

      const resizeObserver = new ResizeObserver(() => {
        measure();
        wake();
      });
      resizeObserver.observe(root);
      const intersection = new IntersectionObserver(([entry]) => {
        onScreen = entry.isIntersecting;
        wake();
      });
      intersection.observe(root);
      document.addEventListener("visibilitychange", wake);
      measure();
      loop();

      const cancelInteractive = whenInteractive(() => {
        if (disposed) return;
        player.loadRest(!dataSaver());
        if (!desktopClass()) return;
        // Ask for the context first: without usable WebGL, three.js is never downloaded.
        const gl = liveCanvas.getContext("webgl2", {
          alpha: true,
          antialias: true,
          premultipliedAlpha: true,
          powerPreference: "high-performance",
          failIfMajorPerformanceCaveat: true,
        });
        if (!gl) return;
        import("./heroScene")
          .then(({ createHeroScene }) => {
            if (disposed) return;
            const scene = createHeroScene(liveCanvas, gl, () => {
              live?.dispose();
              live = null;
              setLive("", 0);
            });
            if (!scene) return;
            scene.resize(width, height, livePixelRatio());
            scene.render(0);
            liveReadyAt = performance.now();
            live = scene;
            wake();
          })
          .catch(() => {
            /* No live scene: the sequence frame stays, which is the same picture. */
          });
      });

      return () => {
        disposed = true;
        cancelInteractive();
        if (raf) cancelAnimationFrame(raf);
        resizeObserver.disconnect();
        intersection.disconnect();
        document.removeEventListener("visibilitychange", wake);
        player.dispose();
        live?.dispose();
        delete root.dataset.sequence;
        delete root.dataset.live;
        liveCanvas.style.opacity = "0";
        liveCanvas.style.visibility = "hidden";
        sequenceCanvas.style.visibility = "hidden";
        frameImage.style.visibility = "";
      };
    };

    const sync = () => {
      stop?.();
      stop = reduced.matches ? null : start();
    };
    sync();
    reduced.addEventListener("change", sync);
    return () => {
      reduced.removeEventListener("change", sync);
      stop?.();
    };
  }, []);

  return (
    <>
      <canvas ref={sequenceRef} style={LAYER} />
      <canvas ref={liveRef} style={{ ...LAYER, opacity: 0 }} />
    </>
  );
}
