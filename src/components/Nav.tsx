import Link from "next/link";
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
      className="flex size-[22px] items-center justify-center rounded-[4px] border-2 border-ink bg-card min-[720px]:size-[26px] min-[720px]:rounded-[5px]"
    >
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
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
      className="size-[13px] min-[720px]:size-[15px]"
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

function StoreButton() {
  if (isExtensionLive) {
    return (
      <a
        href={storeUrl}
        target="_blank"
        rel="noopener"
        className="inline-flex items-center whitespace-nowrap rounded-[7px] border-[3px] border-ink bg-orange px-[13px] py-[7px] text-[14px] font-bold text-ink shadow-hard-2 motion-safe:transition-[transform,box-shadow] motion-safe:hover:translate-x-[2px] motion-safe:hover:translate-y-[2px] motion-safe:hover:shadow-[1px_1px_0_#1c1b17] min-[720px]:px-[18px] min-[720px]:py-[9px] min-[720px]:text-[15px] min-[720px]:shadow-hard-3"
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
      className="inline-flex cursor-not-allowed items-center gap-[7px] whitespace-nowrap rounded-[7px] border-[3px] border-ink bg-locked px-[13px] py-[7px] text-[14px] font-bold text-muted shadow-hard-2 min-[720px]:px-[18px] min-[720px]:py-[9px] min-[720px]:text-[15px] min-[720px]:shadow-hard-3"
    >
      <LockIcon />
      <span className="min-[720px]:hidden">Soon</span>
      <span className="hidden min-[720px]:inline">Add to Chrome · soon</span>
    </button>
  );
}

export default function Nav() {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-50 px-4">
      <nav
        aria-label="Main"
        className="pointer-events-auto mx-auto flex w-full max-w-[860px] items-center justify-between gap-5 rounded-[10px] border-[3px] border-ink bg-card px-2 py-[7px] shadow-hard-5 min-[720px]:px-[10px] min-[720px]:py-[9px] min-[720px]:shadow-hard-6"
      >
        <Link
          href="/"
          className="inline-flex items-center gap-[9px] rounded-[7px] border-[3px] border-ink bg-orange py-1 pl-[5px] pr-[13px] text-[17px] font-bold tracking-[-0.01em] text-ink shadow-hard-2 min-[720px]:py-[5px] min-[720px]:pl-[6px] min-[720px]:pr-4 min-[720px]:text-[19px] min-[720px]:shadow-hard-3"
        >
          <LogoIcon />
          TabPeace
        </Link>

        <ul className="hidden items-center gap-[30px] min-[720px]:flex">
          {links.map((l) => (
            <li key={l.label}>
              <Link
                href={l.href}
                className="inline-flex min-h-11 items-center text-base font-semibold text-ink decoration-2 underline-offset-[5px] hover:underline focus-visible:outline-2 focus-visible:outline-offset-[3px]"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <StoreButton />
      </nav>
    </header>
  );
}
