"use client";

import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from "react";
import { ChevronIcon, CloseIcon, MenuIcon } from "@/components/ui/Icons";
import { LangToggle } from "@/components/ui/LangToggle";
import { LOGO } from "@/lib/assets";
import { lockScroll } from "@/lib/scroll";
import { SITE, type Locale } from "@/lib/site";

export interface HeaderLabels {
  mainNav: string;
  menu: string;
  openMenu: string;
  closeMenu: string;
  language: string;
  home: string;
  call: string;
}

export interface NavLink {
  href: string;
  label: string;
  current: boolean;
}

export type NavEntry =
  | ({ kind: "link" } & NavLink)
  | { kind: "group"; label: string; items: NavLink[] };

/**
 * Desktop: a group of pages behind one button (the disclosure pattern: a
 * button with `aria-expanded` and a plain list of links, no menu roles).
 * Closes on Escape, on a click outside and when focus leaves it.
 */
function NavGroup({ label, items }: { label: string; items: NavLink[] }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLLIElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listId = useId();
  const holdsCurrent = items.some((item) => item.current);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <li
      ref={rootRef}
      className="nav-group"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        className="nav-link nav-group-button t-label"
        aria-expanded={open}
        aria-controls={listId}
        data-current={holdsCurrent || undefined}
        onClick={() => setOpen((v) => !v)}
      >
        {label}
        <ChevronIcon />
      </button>
      <ul id={listId} className="nav-sub" hidden={!open}>
        {items.map((item) => (
          <li key={item.href}>
            <a
              href={item.href}
              className="nav-sub-link t-label"
              aria-current={item.current ? "page" : undefined}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </li>
  );
}

/**
 * Fixed header. It never changes height or colour. From 1280 px the links are
 * inline; below that they live in a full-screen panel under the header, with
 * page scroll locked and focus kept inside header + panel while it is open.
 * Every link is a normal navigation to a real page.
 */
export function Header({
  locale,
  labels,
  nav,
  homeHref,
  langPaths,
  book,
}: {
  locale: Locale;
  labels: HeaderLabels;
  nav: NavEntry[];
  homeHref: string;
  langPaths: Record<Locale, string>;
  /** The header contact button, rendered on the server. */
  book: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // 1 px hairline once the page has scrolled 80 px.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = useCallback((returnFocus = true) => {
    setOpen(false);
    if (returnFocus) buttonRef.current?.focus();
  }, []);

  // Scroll lock, Escape, focus trap, and closing when the layout goes inline.
  useEffect(() => {
    if (!open) return;
    lockScroll(true);

    const focusables = () =>
      [headerRef.current, panelRef.current].flatMap((root) =>
        root
          ? Array.from(
              root.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"),
            ).filter((el) => el.offsetParent !== null)
          : [],
      );

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
        return;
      }
      if (e.key !== "Tab") return;
      const list = focusables();
      if (list.length === 0) return;
      const first = list[0];
      const last = list[list.length - 1];
      const active = document.activeElement as HTMLElement | null;
      if (!active || !list.includes(active)) {
        e.preventDefault();
        first.focus();
      } else if (e.shiftKey && active === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };

    const wide = window.matchMedia("(min-width: 80rem)");
    const onWide = () => wide.matches && close(false);

    document.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      lockScroll(false);
      document.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open, close]);

  // Everything outside header and panel is inert while the menu is open.
  useEffect(() => {
    const outside = document.querySelectorAll<HTMLElement>("[data-page-content]");
    outside.forEach((el) => {
      el.inert = open;
    });
    return () => outside.forEach((el) => (el.inert = false));
  }, [open]);

  return (
    <>
      <header
        ref={headerRef}
        className="site-header on-light"
        data-scrolled={scrolled}
      >
        <div className="wrap header-row">
          <a href={homeHref} className="logo" aria-label={labels.home}>
            <img src={LOGO.src} width={52} height={52} alt="" />
          </a>

          <nav className="nav-inline" aria-label={labels.mainNav}>
            <ul>
              {nav.map((entry) =>
                entry.kind === "group" ? (
                  <NavGroup key={entry.label} label={entry.label} items={entry.items} />
                ) : (
                  <li key={entry.href}>
                    <a
                      href={entry.href}
                      className="nav-link t-label"
                      aria-current={entry.current ? "page" : undefined}
                    >
                      {entry.label}
                    </a>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <LangToggle
            locale={locale}
            paths={langPaths}
            label={labels.language}
            className="lang-inline"
          />

          {book}

          <button
            ref={buttonRef}
            type="button"
            className="menu-button"
            aria-expanded={open}
            aria-controls="menu-panel"
            aria-label={open ? labels.closeMenu : labels.openMenu}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </header>

      <div
        ref={panelRef}
        id="menu-panel"
        className="menu-panel on-light"
        hidden={!open}
        data-lenis-prevent
      >
        <div className="wrap menu-scroll">
          <nav aria-label={labels.menu}>
            <ul className="menu-links">
              {nav.map((entry) =>
                entry.kind === "group" ? (
                  <li key={entry.label} className="menu-group">
                    <span className="menu-group-label t-small c-slate" id="menu-group-label">
                      {entry.label}
                    </span>
                    <ul aria-labelledby="menu-group-label">
                      {entry.items.map((item) => (
                        <li key={item.href}>
                          <a
                            href={item.href}
                            className="t-body"
                            aria-current={item.current ? "page" : undefined}
                            onClick={() => close(false)}
                          >
                            {item.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </li>
                ) : (
                  <li key={entry.href}>
                    <a
                      href={entry.href}
                      className="t-h3"
                      aria-current={entry.current ? "page" : undefined}
                      onClick={() => close(false)}
                    >
                      {entry.label}
                    </a>
                  </li>
                ),
              )}
            </ul>
          </nav>
          <LangToggle locale={locale} paths={langPaths} label={labels.language} />
        </div>
        <div className="wrap menu-foot">
          <a
            href={SITE.phoneHref}
            className="btn btn-quiet"
            style={{ display: "flex", width: "100%" }}
            aria-label={`${labels.call} ${SITE.phoneDisplay.replace(/\u00A0/g, " ")}`}
          >
            {SITE.phoneDisplay}
          </a>
        </div>
      </div>
    </>
  );
}
