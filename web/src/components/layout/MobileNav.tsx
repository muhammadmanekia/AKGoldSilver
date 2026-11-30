"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { contact, drawer, nav } from "@/lib/site";
import { ChevronDown } from "./Icons";
import NavLink from "./NavLink";

export default function MobileNav() {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const close = () => setOpen(false);
  const drawerId = useId();
  const hamburgerRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const hamburger = hamburgerRef.current;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        return;
      }
      if (e.key !== "Tab" || !drawerRef.current) return;
      const items = drawerRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      const activeEl = document.activeElement;
      if (e.shiftKey && activeEl === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && activeEl === last) {
        e.preventDefault();
        first.focus();
      } else if (!drawerRef.current.contains(activeEl)) {
        e.preventDefault();
        first.focus();
      }
    }
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      hamburger?.focus();
    };
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-label="menu"
        aria-expanded={open}
        aria-controls={drawerId}
        ref={hamburgerRef}
        onClick={() => setOpen(true)}
        className="flex h-10 w-10 items-center justify-center text-gold-ink"
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <path d="M3 6h18M3 12h18M3 18h18" />
        </svg>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[60] bg-black/60"
          onClick={close}
          aria-hidden="true"
        />
      )}
      <aside
        id={drawerId}
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        aria-hidden={!open}
        inert={!open}
        className={`fixed right-0 top-0 z-[70] flex h-full w-[80vw] max-w-[320px] flex-col bg-surface transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <button
          type="button"
          aria-label="close menu"
          ref={closeRef}
          onClick={close}
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center text-ink"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M5 5l14 14M19 5 5 19" />
          </svg>
        </button>
        <nav className="flex-1 px-6 pt-20">
          <ul className="flex flex-col gap-6 text-[18px] text-ink">
            {nav.map((item) => (
              <li key={item.label}>
                {item.children ? (
                  <>
                    <button
                      type="button"
                      aria-expanded={expanded === item.label}
                      onClick={() => setExpanded(expanded === item.label ? null : item.label)}
                      className="flex items-center gap-2"
                    >
                      {item.label}
                      <ChevronDown className={expanded === item.label ? "rotate-180" : ""} />
                    </button>
                    {expanded === item.label && (
                      <ul className="mt-4 flex flex-col gap-4 pl-4 text-[16px] text-ink-muted">
                        {item.href !== "#" && (
                          <li>
                            <Link href={item.href} onClick={close}>{item.label}</Link>
                          </li>
                        )}
                        {item.children.map((c) => (
                          <li key={c.href}>
                            <Link href={c.href} onClick={close}>{c.label}</Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </>
                ) : (
                  <NavLink href={item.href} onClick={close}>{item.label}</NavLink>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <div className="bg-gold px-6 py-8 text-dark-text">
          <p className="font-heading text-[23px] font-medium leading-tight">{drawer.title}</p>
          <p className="mt-4 text-[14px]">
            <a href={contact.phoneHref}>{contact.phone}</a>
          </p>
          <p className="mt-2 break-all text-[14px]">
            <a href={contact.emailHref}>{contact.email}</a>
          </p>
        </div>
      </aside>
    </div>
  );
}
