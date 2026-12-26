"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { nav, parish } from "../data";

// Shown directly in the bar on wide screens. Everything is in the Menu.
const quickLinks = nav.filter((item) => item.quick);

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-cream shadow-md">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <a
          href="/"
          className="flex min-h-14 min-w-0 items-center gap-2 sm:gap-3"
          onClick={() => setOpen(false)}
        >
          <Image
            src="/assets/emblem.png"
            alt=""
            width={48}
            height={48}
            className="h-10 w-10 shrink-0 sm:h-12 sm:w-12 object-contain"
            priority
          />
          <span className="font-display text-sm font-bold leading-tight text-navy sm:text-xl">
            {parish.name}
            <span className="block font-sans text-xs font-semibold leading-tight text-teal-deep">
              {parish.location}
            </span>
          </span>
        </a>

        <div className="flex shrink-0 items-center gap-2">
          <nav aria-label="Main pages" className="hidden items-center xl:flex">
            {quickLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="flex min-h-14 items-center rounded-xl px-3 text-sm font-semibold text-navy hover:bg-gold/25"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            aria-expanded={open}
            aria-controls="site-menu"
            className="flex min-h-14 cursor-pointer items-center gap-2 rounded-xl bg-navy px-4 text-base font-bold text-cream hover:bg-navy-light"
            onClick={() => setOpen((v) => !v)}
          >
            <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              {open ? (
                <path d="M18 6 6 18M6 6l12 12" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="site-menu"
          aria-label="All pages"
          className="max-h-[calc(100dvh-5rem)] overflow-y-auto overscroll-contain border-t-2 border-gold bg-cream"
        >
          <ul className="mx-auto grid max-w-6xl gap-3 p-4 sm:grid-cols-2 sm:p-6 lg:grid-cols-3">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-16 items-center rounded-xl border-2 border-navy/20 bg-white px-5 py-3 text-lg font-semibold text-navy hover:border-navy hover:bg-gold/20"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
