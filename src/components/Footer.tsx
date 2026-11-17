import Link from "next/link";
import Container from "./Container";

const linkClass =
  "inline-flex min-h-11 items-center underline-offset-4 hover:underline";

export default function Footer() {
  return (
    <Container
      as="footer"
      className="flex flex-col items-center gap-x-8 gap-y-2 rounded-[20px] border-[3px] border-ink bg-ink px-6 py-5 text-center text-bg sm:rounded-[28px] sm:px-9 sm:py-[26px] min-[900px]:flex-row min-[900px]:justify-between min-[900px]:text-left"
    >
      <Link href="/" className={`${linkClass} text-[19px] font-bold`}>
        TabPeace
      </Link>
      <p className="font-mono text-[14px] text-bg/85">
        © 2026 TabPeace · built in public by Anal Shaju
      </p>
      <nav
        aria-label="Footer"
        className="flex flex-wrap justify-center gap-x-5 font-mono text-[14px]"
      >
        <Link href="/#features" className={linkClass}>
          Features
        </Link>
        <Link href="/#faq" className={linkClass}>
          FAQ
        </Link>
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
    </Container>
  );
}
