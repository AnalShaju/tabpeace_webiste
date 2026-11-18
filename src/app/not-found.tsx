import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/Container";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <Container as="main" id="main" className="flex-1">
      <section className="box flex min-h-[60svh] flex-col items-center justify-center bg-bg px-6 pb-12 pt-28 text-center sm:pt-32">
        <h1 className="text-[clamp(32px,5vw,56px)] font-bold leading-[1.08] tracking-[-0.03em]">
          Page not found
        </h1>
        <p className="mt-4 max-w-[420px] text-base leading-[1.6] text-muted sm:text-[18px]">
          That page doesn&apos;t exist, or it moved. Head back to the start.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex min-h-12 items-center rounded-[14px] border-[3px] border-ink bg-orange px-[30px] text-base font-bold text-ink shadow-hard-6 motion-safe:transition-[transform,box-shadow] motion-safe:hover:translate-x-[3px] motion-safe:hover:translate-y-[3px] motion-safe:hover:shadow-hard-3 sm:text-[17px]"
        >
          Back to home
        </Link>
      </section>
    </Container>
  );
}
