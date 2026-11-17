import Link from "next/link";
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
      className="flex size-[22px] flex-none items-center justify-center rounded-[5px] border-2 border-ink bg-card"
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

function LockIcon() {
  return (
    <svg
      aria-hidden="true"
      className="size-[13px] flex-none"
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

const buttonBase =
  "inline-flex items-center whitespace-nowrap rounded-[7px] border-2 border-ink px-[14px] py-[7px] text-[12px] font-bold leading-4 shadow-hard-2 min-[720px]:text-[13px]";

function StoreButton() {
  if (isExtensionLive) {
    return (
      <a
        href={storeUrl}
        target="_blank"
        rel="noopener"
        className={`${buttonBase} bg-orange text-ink motion-safe:transition-[transform,box-shadow] motion-safe:hover:translate-x-[2px] motion-safe:hover:translate-y-[2px] motion-safe:hover:shadow-[1px_1px_0_#1c1b17]`}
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
      className={`${buttonBase} cursor-not-allowed gap-1.5 bg-locked text-muted`}
    >
      <LockIcon />
      <span className="min-[720px]:hidden">Soon</span>
      <span className="hidden min-[720px]:inline">Add to Chrome · soon</span>
    </button>
  );
}

export default function Nav() {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-7 z-50 sm:top-8 px-4 sm:px-6">
      <Container>
        <nav
          aria-label="Main"
          className="pointer-events-auto mx-auto flex w-[calc(100%-24px)] max-w-[780px] items-center justify-between gap-4 rounded-[10px] border-[3px] border-ink bg-card px-[6px] py-[5px] shadow-hard-4 min-[720px]:w-[calc(100%-32px)] min-[720px]:px-2 min-[720px]:py-[6px] min-[720px]:shadow-hard-5"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-[7px] border-2 border-ink bg-orange py-1 pl-[5px] pr-3 text-[15px] font-bold leading-[22px] tracking-[-0.01em] text-ink shadow-hard-2 min-[720px]:text-[16px]"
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

          <StoreButton />
        </nav>
      </Container>
    </header>
  );
}
