import Link from "next/link";
import Container from "./Container";

export default function Footer() {
  return (
    <Container
      as="footer"
      className="flex items-center justify-between gap-x-6 rounded-[20px] border-[3px] border-ink bg-ink px-6 py-5 text-bg sm:rounded-[28px] sm:px-9 sm:py-[26px]"
    >
      <Link
        href="/"
        aria-label="TabPeace home"
        className="inline-flex min-h-11 items-center gap-2.5 text-[19px] font-bold underline-offset-4 hover:underline"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo/tabpeace-mark.svg" alt="" width={28} height={28} />
        TabPeace
      </Link>
      <div className="flex flex-wrap items-center justify-end gap-x-6 font-mono text-[14px]">
        <Link
          href="/privacy"
          className="inline-flex min-h-11 items-center underline decoration-2 underline-offset-4 hover:text-orange focus-visible:outline-2 focus-visible:outline-offset-[3px]"
        >
          Privacy
        </Link>
        <p>
          by{" "}
          <a
            href="https://x.com/analshaju_"
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-2 underline-offset-4 hover:text-orange focus-visible:outline-2 focus-visible:outline-offset-[3px]"
          >
            Anal Shaju
          </a>
        </p>
      </div>
    </Container>
  );
}
