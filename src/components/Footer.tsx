import Link from "next/link";

const linkClass =
  "inline-flex min-h-11 items-center underline underline-offset-4";

export default function Footer() {
  return (
    <footer className="border-t-[3px] border-ink bg-card">
      <div className="mx-auto flex w-full max-w-[1120px] flex-col items-center justify-center gap-x-6 px-6 py-4 text-center font-mono text-[14px] text-muted sm:flex-row sm:flex-wrap">
        <p>© 2026 TabPeace · built in public by Anal Shaju</p>
        <nav
          aria-label="Footer"
          className="flex flex-wrap justify-center gap-x-5"
        >
          <Link href="/privacy" className={linkClass}>
            Privacy
          </Link>
          <a href="mailto:hello.tabpeace@gmail.com" className={linkClass}>
            hello.tabpeace@gmail.com
          </a>
          <a
            href="https://x.com/analshaju_"
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            @analshaju_
          </a>
        </nav>
      </div>
    </footer>
  );
}
