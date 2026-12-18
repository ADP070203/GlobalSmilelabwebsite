"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { setLenis } from "@/lib/scroll";
import { beatAt, stageProgress } from "@/lib/stageProgress";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText, CustomEase);

declare global {
  interface Window {
    __gscReady?: boolean;
  }
}

/** The `settle` curve from DESIGN.md section 6. */
const SETTLE = CustomEase.create("settle", "0.22,1,0.36,1");
const MOTION_OK = "(prefers-reduced-motion: no-preference)";

/** True when a word in the heading has wrapped at one of its soft hyphens.
 *  Such a heading is revealed as one block, never split into lines. */
function wrapsAtSoftHyphen(el: HTMLElement): boolean {
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const text = node.textContent ?? "";
    for (
      let i = text.indexOf("\u00AD");
      i !== -1;
      i = text.indexOf("\u00AD", i + 1)
    ) {
      if (i === 0 || i + 1 >= text.length) continue;
      range.setStart(node, i - 1);
      range.setEnd(node, i);
      const before = range.getBoundingClientRect();
      range.setStart(node, i + 1);
      range.setEnd(node, i + 2);
      const after = range.getBoundingClientRect();
      if (after.top > before.top + before.height / 2) return true;
    }
  }
  return false;
}

/** Headline reveal by line: 24 px, 600 ms, settle, 80 ms stagger capped at
 *  three lines; the supporting paragraph follows 120 ms after the last line.
 *  The split is reverted the moment the reveal ends. */
function revealHeading(
  title: HTMLElement,
  follow: HTMLElement | null,
  splitAllowed: boolean,
  onDone?: () => void,
) {
  let split: SplitText | null = null;
  let targets: Element[] = [title];

  if (splitAllowed && !wrapsAtSoftHyphen(title)) {
    split = SplitText.create(title, { type: "lines" });
    if (split.lines.length > 0) targets = split.lines;
  }

  const lastDelay = Math.min(targets.length - 1, 2) * 0.08;
  const tl = gsap.timeline({
    onComplete: () => {
      split?.revert();
      gsap.set([title, follow].filter(Boolean), {
        clearProps: "opacity,transform",
      });
      window.removeEventListener("resize", finish);
      onDone?.();
    },
  });
  // A resize during the reveal jumps it to its end state.
  function finish() {
    tl.progress(1);
  }
  window.addEventListener("resize", finish);

  gsap.set(targets, { opacity: 0, y: 24 });
  if (targets[0] !== title) gsap.set(title, { opacity: 1 });
  tl.to(targets, {
    opacity: 1,
    y: 0,
    duration: 0.6,
    ease: SETTLE,
    stagger: (i: number) => Math.min(i, 2) * 0.08,
  });
  if (follow) {
    gsap.set(follow, { opacity: 0, y: 20 });
    tl.to(
      follow,
      { opacity: 1, y: 0, duration: 0.6, ease: SETTLE },
      lastDelay + 0.12,
    );
  }
  return tl;
}

/**
 * All scroll and text motion for a page. Renders nothing.
 *
 * With `prefers-reduced-motion: reduce` none of this runs: no Lenis, nothing
 * sticky, nothing scrubbed, no hidden text. If the preference changes while
 * the page is open, gsap.matchMedia reverts or rebuilds everything.
 *
 * Safe on any page. The stage block only runs when the page has a stage, a
 * hero and a stage spacer (the home page); inner pages get Lenis and the
 * `data-reveal` headline reveals alone. Everything is rebuilt when the route
 * changes, so it also works when mounted once in a shared layout.
 */
export function Motion() {
  const pathname = usePathname();

  useGSAP(
    () => {
      const root = document.documentElement;
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        root.classList.add("js-motion");
        window.__gscReady = true;

        /* ---- Lenis, driven by the GSAP ticker ------------------------------ */
        const lenis = new Lenis({ lerp: 0.1, autoRaf: false, anchors: true });
        setLenis(lenis);
        lenis.on("scroll", ScrollTrigger.update);
        const tick = (time: number) => lenis.raf(time * 1000);
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);
        ScrollTrigger.config({ ignoreMobileResize: true });

        const cleanups: (() => void)[] = [];

        /* ---- Stage: hero progress, story scrub, handover ------------------- */
        const stage = document.querySelector<HTMLElement>("[data-stage]");
        const hero = document.querySelector<HTMLElement>("[data-hero]");
        const spacer = document.querySelector<HTMLElement>(
          "[data-stage-spacer]",
        );

        if (stage && hero && spacer) {
          const beats = gsap.utils.toArray<HTMLElement>("[data-beat]", stage);
          const indicator = stage.querySelector<HTMLElement>(
            "[data-story-indicator]",
          );
          const count = stage.querySelector<HTMLElement>("[data-story-count]");

          // The pin length is whatever CSS made it: spacer = pin + 200lvh.
          // The story starts while the hero is still leaving (LEAD of a viewport
          // early), so the crown begins to respond after a short scroll instead
          // of a full screen of nothing. The spacer in CSS is shorter by the same
          // amount, so the pin length itself is unchanged.
          const LEAD = 0.55;
          const lead = () => stage.offsetHeight * LEAD;
          const pinLength = () =>
            spacer.offsetHeight - 2 * stage.offsetHeight + lead();

          const apply = (story: number) => {
            stageProgress.story = story;
            // Drives the five-step rail in the indicator row (globals.css).
            stage.style.setProperty("--story", story.toFixed(4));
            const n = String(beatAt(story) + 1);
            if (count && count.textContent !== n) count.textContent = n;
          };

          const heroText = hero.querySelector<HTMLElement>(".hero-text");
          const heroScroll = hero.querySelector<HTMLElement>(".hero-scroll");
          const fadeHeroText = (p: number) => {
            if (!heroText) return;
            // Below 1024 px the text sits under the crown and reaches it after
            // a few dozen pixels, so it has to be gone quickly; on desktop it sits
            // beside the crown and can leave slowly.
            const wide = window.innerWidth >= 1024;
            const from = wide ? 0.08 : 0.02;
            const span = wide ? 0.26 : 0.14;
            const o = Math.max(0, Math.min(1, 1 - (p - from) / span));
            heroText.style.opacity = o.toFixed(3);
            heroText.style.visibility = o === 0 ? "hidden" : "";
            // The static "Scroll" line leaves with the text instead of drifting
            // up past the first story line.
            if (heroScroll) heroScroll.style.opacity = o.toFixed(3);
          };

          ScrollTrigger.create({
            trigger: hero,
            start: "top top",
            end: "bottom top",
            // The hero text scrolls up over the sticky crown; fade it out early
            // so the headline is never legible on top of the object.
            onUpdate: (self) => {
              stageProgress.hero = self.progress;
              fadeHeroText(self.progress);
            },
            onRefresh: (self) => {
              stageProgress.hero = self.progress;
              fadeHeroText(self.progress);
            },
          });

          // One master timeline, total duration 1 = the whole pin, linear.
          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: spacer,
              start: () => `top top+=${lead()}`,
              end: () => `+=${pinLength()}`,
              scrub: true,
              invalidateOnRefresh: true,
              onUpdate: (self) => apply(self.progress),
              onRefresh: (self) => apply(self.progress),
            },
          });

          gsap.set(beats, { opacity: 0, y: 30 });
          if (indicator) {
            gsap.set(indicator, { autoAlpha: 0 });
            tl.to(indicator, { autoAlpha: 1, duration: 0.03 }, 0);
          }

          // [fade-in start, fade-out start]. In: 30 px up over 0.03; out: 20 px
          // over 0.025. The gaps keep two beats from ever being legible at once.
          // Five beats of equal length (STORY.beatStarts): scan, design, milling,
          // finishing, fit. Each line arrives just after its picture has begun.
          const windows: [number, number | null][] = [
            [0.0, 0.165],
            [0.21, 0.365],
            [0.41, 0.565],
            [0.61, 0.765],
            [0.81, null], // stays; it recedes with the crown during the handover
          ];
          beats.forEach((beat, i) => {
            const window = windows[i];
            if (!window) return;
            const [fadeIn, fadeOut] = window;
            tl.fromTo(
              beat,
              { opacity: 0, y: 30 },
              { opacity: 1, y: 0, duration: 0.03, immediateRender: false },
              fadeIn,
            );
            if (fadeOut !== null) {
              tl.to(beat, { opacity: 0, y: -20, duration: 0.025 }, fadeOut);
            }
          });

          tl.set({}, {}, 1);

          // Handover: while the sheet rises the studio darkens and the crown
          // recedes (see .stage-box in globals.css), eased so it starts gently.
          const handover = (p: number) => {
            const eased = p * p * (3 - 2 * p);
            stage.style.setProperty("--dim", (eased * 0.2).toFixed(4));
            stage.style.setProperty("--out", eased.toFixed(4));
            // Once the indicator row is fading, take the skip link out of the
            // tab order so focus can never land on something hidden.
            if (indicator) indicator.inert = p > 0.1;
          };
          ScrollTrigger.create({
            trigger: spacer,
            // Starts a little before the sheet itself arrives, because the
            // feather of light ahead of it is already on screen by then.
            start: () =>
              `top+=${pinLength() - lead() - stage.offsetHeight * 0.25} top`,
            end: () => `+=${stage.offsetHeight * 1.25}`,
            invalidateOnRefresh: true,
            // Once the sheet covers the indicator row, take the skip link out of
            // the tab order so focus can never land on something hidden.
            onUpdate: (self) => handover(self.progress),
            onRefresh: (self) => handover(self.progress),
          });

          cleanups.push(() => {
            stageProgress.hero = 0;
            stageProgress.story = 0;
            stage.style.removeProperty("--story");
            stage.style.removeProperty("--dim");
            stage.style.removeProperty("--out");
            if (indicator) indicator.inert = false;
            if (heroText) {
              heroText.style.opacity = "";
              heroText.style.visibility = "";
            }
            if (heroScroll) heroScroll.style.opacity = "";
            gsap.set([...beats, indicator].filter(Boolean), {
              clearProps: "all",
            });
          });
        }

        /* ---- Hero headline: starts 200 ms after the crown fade begins ------ */
        const heroTitle = document.querySelector<HTMLElement>(
          '[data-hero-reveal="title"]',
        );
        const heroSupport = document.querySelector<HTMLElement>(
          '[data-hero-reveal="support"]',
        );
        if (heroTitle && window.scrollY < window.innerHeight * 0.5) {
          let started = false;
          const start = (fontsReady: boolean) => {
            if (started) return;
            started = true;
            // Hand over from the CSS hidden state to the animation in one step.
            const tween = revealHeading(heroTitle, heroSupport, fontsReady);
            heroTitle.setAttribute("data-taken", "");
            heroSupport?.setAttribute("data-taken", "");
            cleanups.push(() => tween.progress(1));
          };
          const delay = gsap.delayedCall(0.2, () => {
            // Wait for the font, but never more than 300 ms: then reveal as one
            // block in the fallback font rather than keep the headline hidden.
            const late = gsap.delayedCall(0.3, () => start(false));
            document.fonts.ready.then(() => {
              late.kill();
              start(true);
            });
            cleanups.push(() => late.kill());
          });
          cleanups.push(() => delay.kill());
        } else {
          heroTitle?.setAttribute("data-taken", "");
          heroSupport?.setAttribute("data-taken", "");
        }

        /* ---- Headlines below the fold -------------------------------------- */
        // A block is armed (hidden) only if it is entirely below the viewport
        // right now. Anything already on screen is left alone and never animated.
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((block) => {
          const title = block.querySelector<HTMLElement>("[data-reveal-title]");
          const follow = block.querySelector<HTMLElement>(
            "[data-reveal-follow]",
          );
          if (!title) return;
          if (block.getBoundingClientRect().top < window.innerHeight) return;

          const armed = [title, follow].filter(Boolean) as HTMLElement[];
          armed.forEach((el) => el.setAttribute("data-reveal-armed", ""));
          let tween: gsap.core.Timeline | null = null;
          const disarm = () =>
            armed.forEach((el) => el.removeAttribute("data-reveal-armed"));

          ScrollTrigger.create({
            trigger: block,
            start: "top 80%",
            once: true,
            onEnter: () => {
              tween = revealHeading(
                title,
                follow,
                document.fonts.status === "loaded",
              );
              disarm();
            },
          });
          cleanups.push(() => {
            tween?.progress(1);
            disarm();
          });
        });

        // Positions depend on the web font and on images.
        document.fonts.ready.then(() => ScrollTrigger.refresh());

        return () => {
          cleanups.forEach((fn) => fn());
          gsap.ticker.remove(tick);
          lenis.destroy();
          setLenis(null);
          root.classList.remove("js-motion");
        };
      });
    },
    // A new route is a new document as far as scroll positions go.
    { dependencies: [pathname], revertOnUpdate: true },
  );

  return null;
}
