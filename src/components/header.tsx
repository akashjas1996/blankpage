"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Mark } from "@/components/icons";
import { nav } from "@/lib/site";
import { PageLink } from "@/components/page-link";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [sketch, setSketch] = useState(false);
  const clicks = useRef(0);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const menu = menuRef.current;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (event.key !== "Tab" || !menu) return;
      const nodes = menu.querySelectorAll<HTMLElement>("a, button");
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  function onMarkClick() {
    clicks.current += 1;
    if (clicks.current >= 5) setSketch(true);
  }

  return (
    <header
      className={scrolled ? "header is-scrolled" : "header"}
      style={{ viewTransitionName: "site-header" }}
    >
      <div className="wrap header-bar">
        <div className="brand">
          <button
            type="button"
            className="mark-btn"
            onClick={onMarkClick}
            aria-label="Blankpage symbol"
          >
            <Mark />
          </button>
          <PageLink href="/" variant="back" className="brand-name">
            blankpage
          </PageLink>
          {sketch ? <Sketch /> : null}
        </div>

        <nav className="nav" aria-label="Primary">
          {nav.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <PageLink
                key={item.href}
                href={item.href}
                className="nav-link"
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </PageLink>
            );
          })}
          <PageLink href="/start" className="button button-nav">
            <span>Start something</span>
            <svg className="arrow arrow-ne" viewBox="0 0 18 18" aria-hidden="true">
              <path d="M4.5 13.5 13.5 4.5" />
              <path d="M7 4.5h6.5V11" />
            </svg>
          </PageLink>
        </nav>

        <button
          ref={toggleRef}
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen(true)}
        >
          menu
        </button>
      </div>

      {open ? (
        <div ref={menuRef} id="site-menu" className="menu">
          <div className="wrap menu-bar">
            <span className="brand-name">blankpage</span>
            <button ref={closeRef} type="button" className="menu-toggle" onClick={() => setOpen(false)}>
              close
            </button>
          </div>
          <nav className="wrap menu-nav" aria-label="Mobile">
            {nav.map((item) => (
              <PageLink key={item.href} href={item.href} className="menu-link" onClick={() => setOpen(false)}>
                {item.label}
              </PageLink>
            ))}
            <PageLink href="/start" className="menu-link menu-start" onClick={() => setOpen(false)}>
              Start something
            </PageLink>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

function Sketch() {
  return (
    <svg className="sketch" viewBox="0 0 140 90" aria-hidden="true">
      <path d="M8 18h46M8 18v38h62" />
      <path d="M28 70c18-22 40-8 52 6" />
      <path d="M86 28h28M100 16v28" />
      <text x="78" y="78">
        make
      </text>
    </svg>
  );
}
