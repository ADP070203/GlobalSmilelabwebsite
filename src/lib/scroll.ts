import type Lenis from "lenis";

/** The one Lenis instance, when smooth scrolling is active (it is off with
 *  reduced motion). Kept outside React so any component can reach it. */
let lenis: Lenis | null = null;

export function setLenis(instance: Lenis | null) {
  lenis = instance;
}

export function getLenis(): Lenis | null {
  return lenis;
}

/** Scrolls to an in-page target, through Lenis when it is running. Lenis and
 *  the browser both honour the target's `scroll-margin-top`. */
export function scrollToTarget(hash: string) {
  const id = decodeURIComponent(hash.replace(/^#/, ""));
  const target = document.getElementById(id);
  if (!target) return;
  if (lenis) {
    lenis.scrollTo(target);
  } else {
    target.scrollIntoView();
  }
  if (target.tabIndex < 0 && !target.hasAttribute("tabindex")) {
    target.setAttribute("tabindex", "-1");
  }
  target.focus({ preventScroll: true });
}

/** Locks or unlocks page scrolling (used by the mobile menu). */
export function lockScroll(locked: boolean) {
  document.documentElement.classList.toggle("scroll-locked", locked);
  if (locked) lenis?.stop();
  else lenis?.start();
}

export const SCROLL_STORE_KEY = "gsc-scroll";

/** Remembers where the visitor is (section + fraction through it) so the
 *  other language can open at the same place. sessionStorage only: no cookie. */
export function rememberScrollPosition() {
  try {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("[data-section]"),
    );
    const y = window.scrollY;
    let current: HTMLElement | null = null;
    let currentTop = 0;
    for (const el of sections) {
      const top = el.getBoundingClientRect().top + y;
      if (top <= y + 1 && (!current || top >= currentTop)) {
        current = el;
        currentTop = top;
      }
    }
    if (!current) return;
    const fraction = (y - currentTop) / Math.max(1, current.offsetHeight);
    sessionStorage.setItem(
      SCROLL_STORE_KEY,
      JSON.stringify({ s: current.dataset.section, f: fraction, t: Date.now() }),
    );
  } catch {
    /* storage unavailable: the other language simply opens at the top */
  }
}

/** Runs inline at the end of <body>, before first paint, and restores the
 *  position saved by `rememberScrollPosition`. */
export const RESTORE_SCROLL_SCRIPT = `(function(){try{var k=${JSON.stringify(
  SCROLL_STORE_KEY,
)},r=sessionStorage.getItem(k);if(!r)return;sessionStorage.removeItem(k);var d=JSON.parse(r);if(!d||Date.now()-d.t>15000)return;var e=document.querySelector('[data-section="'+d.s+'"]');if(!e)return;history.scrollRestoration="manual";var go=function(){var y=e.getBoundingClientRect().top+window.scrollY+d.f*e.offsetHeight;window.scrollTo(0,Math.max(0,y))};go();window.addEventListener("load",function(){if(!window.__gscUserScrolled)go()},{once:true});window.addEventListener("wheel",function(){window.__gscUserScrolled=true},{once:true,passive:true});window.addEventListener("touchstart",function(){window.__gscUserScrolled=true},{once:true,passive:true})}catch(e){}})()`;

/** Runs inline in <head>, before first paint. Turns motion mode on only when
 *  the visitor has not asked for reduced motion. If the main script has not
 *  taken over within 4 s, motion mode is turned off again so the page falls
 *  back to the plain, fully visible layout. */
export const MOTION_BOOT_SCRIPT = `(function(){try{if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;var d=document.documentElement;d.classList.add("js-motion");setTimeout(function(){if(!window.__gscReady)d.classList.remove("js-motion")},4000)}catch(e){}})()`;
