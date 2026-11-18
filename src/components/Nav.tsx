"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Container from "./Container";
import { isExtensionLive, storeUrl } from "./CtaButton";

const links = [
  { href: "/#features", label: "Features" },
  { href: "/#faq", label: "FAQ" },
  { href: "/privacy", label: "Privacy" },
];

function LogoIcon() {
  return (
    <span
      aria-hidden="true"
      className="flex size-[22px] flex-none items-center justify-center rounded-[5px] border-2 border-ink bg-card max-[359px]:hidden"
    >
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
        <path
          d="M4 8h16M4 16h10"
          stroke="#1c1b17"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}

function LockIcon({ size }: { size: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      className="flex-none"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#3a382f"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="4" y="11" width="16" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </svg>
  );
}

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

/**
 * The Add to Chrome button, one component for both places it appears.
 * where="bar": inside the navbar (locked: only from 720px up, since phones
 * keep it in the menu). where="menu": full-width last item of the phone menu.
 * Live or locked comes from the same source as the hero button.
 */
function StoreButton({ where }: { where: "bar" | "menu" }) {
  const base =
    where === "bar"
      ? "whitespace-nowrap rounded-[7px] border-2 px-[14px] py-[7px] text-[12px] leading-4 shadow-hard-2 min-[720px]:text-[13px]"
      : "mt-[10px] w-full justify-center gap-2 rounded-[7px] border-[3px] px-4 py-3 text-[15px] min-h-12 shadow-hard-3 min-[720px]:hidden";
  const common = `items-center border-ink font-bold ${base}`;

  if (isExtensionLive) {
    return (
      <a
        href={storeUrl}
        target="_blank"
        rel="noopener"
        className={`${common} inline-flex bg-orange text-ink motion-safe:transition-[transform,box-shadow] motion-safe:hover:translate-x-[2px] motion-safe:hover:translate-y-[2px] motion-safe:hover:shadow-[1px_1px_0_#1c1b17]`}
      >
        Add to Chrome
      </a>
    );
  }
  return (
    <button
      type="button"
      disabled
      aria-disabled="true"
      className={`${common} cursor-not-allowed bg-locked text-muted ${
        where === "bar"
          ? "hidden gap-1.5 min-[720px]:inline-flex"
          : "inline-flex"
      }`}
    >
      <LockIcon size={where === "bar" ? 13 : 15} />
      Add to Chrome · soon
    </button>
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
              className="inline-flex items-center gap-2 rounded-[7px] border-2 border-ink bg-orange py-1 pl-[5px] pr-3 text-[15px] font-bold leading-[22px] tracking-[-0.01em] text-ink shadow-hard-2 max-[359px]:pl-3 min-[720px]:text-[16px]"
            >
              <LogoIcon />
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
              <StoreButton where="bar" />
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
            <StoreButton where="menu" />
          </div>
        </div>
      </Container>
    </header>
  );
}
