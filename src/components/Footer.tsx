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
        className="inline-flex min-h-11 items-center text-[19px] font-bold underline-offset-4 hover:underline"
      >
        TabPeace
      </Link>
      <p className="font-mono text-[14px]">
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
    </Container>
  );
}
