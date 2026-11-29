"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Container from "./Container";
import CtaButton from "./CtaButton";

const links = [
  { href: "/#features", label: "Features" },
  { href: "/#faq", label: "FAQ" },
];

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg
      aria-hidden="true"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#1c1b17"
      strokeWidth="2.4"
      strokeLinecap="round"
    >
      {open ? (
        <path d="M6 6l12 12M18 6L6 18" />
      ) : (
        <path d="M4 7h16M4 12h16M4 17h16" />
      )}
    </svg>
  );
}

export default function Nav() {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  // Close on Escape and on any tap outside the bar and panel.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onPointer = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-7 z-50 px-4 sm:top-8 sm:px-6">
      <Container>
        <div
          ref={wrapRef}
          className="pointer-events-auto relative mx-auto w-[calc(100%-24px)] max-w-[780px] min-[720px]:w-[calc(100%-32px)]"
        >
          <nav
            aria-label="Main"
            className="flex items-center justify-between gap-2 rounded-[10px] border-[3px] border-ink bg-card px-[6px] py-[5px] shadow-hard-4 min-[720px]:gap-4 min-[720px]:px-2 min-[720px]:py-[6px] min-[720px]:shadow-hard-5"
          >
            <Link
              href="/"
              aria-label="TabPeace home"
              className="inline-flex items-center gap-2 rounded-[7px] py-px pl-1 pr-2 text-[20px] font-bold leading-[34px] tracking-[-0.02em] text-ink"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logo/tabpeace-mark.svg"
                alt=""
                width={34}
                height={34}
                className="size-[30px] flex-none min-[720px]:size-[34px]"
              />
              TabPeace
            </Link>

            <ul className="hidden items-center gap-[22px] min-[720px]:flex">
              {links.map((l) => (
                <li key={l.label}>
                  {/* The ::after strip keeps a 44px tall hit area without
                      making the bar taller. */}
                  <Link
                    href={l.href}
                    className="relative inline-flex items-center text-[14px] font-semibold text-ink decoration-2 underline-offset-[5px] after:absolute after:inset-x-0 after:-inset-y-3 after:content-[''] hover:underline focus-visible:outline-2 focus-visible:outline-offset-[3px]"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-2">
              <CtaButton size="bar" />
              <button
                type="button"
                aria-label="Menu"
                aria-expanded={open}
                aria-controls="mobile-menu"
                onClick={() => setOpen((v) => !v)}
                className="flex size-[38px] flex-none items-center justify-center rounded-[7px] border-2 border-ink bg-card shadow-hard-2 min-[720px]:hidden"
              >
                <MenuIcon open={open} />
              </button>
            </div>
          </nav>

          <div
            id="mobile-menu"
            hidden={!open}
            className="absolute inset-x-0 top-full mt-[10px] rounded-[10px] border-[3px] border-ink bg-card p-2 shadow-hard-5 min-[720px]:hidden"
          >
            <ul>
              {links.map((l) => (
                <li
                  key={l.label}
                  className="border-b-2 border-ink/12 last:border-b-0"
                >
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="flex min-h-12 items-center rounded-[7px] px-[14px] text-[17px] font-semibold text-ink [-webkit-tap-highlight-color:transparent] hover:bg-bg active:bg-bg"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <CtaButton size="menu" onClick={() => setOpen(false)} />
          </div>
        </div>
      </Container>
    </header>
  );
}
