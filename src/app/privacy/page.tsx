import type { Metadata } from "next";
import type { ReactNode } from "react";
import Container from "@/components/Container";
import {
  policyEffectiveLine,
  policySections,
  policySummary,
  policyTitle,
  type PolicyBlock,
} from "@/content/privacy";
import { site } from "@/lib/site";

const title = `Privacy Policy – ${site.name}`;
const description =
  "How the TabPeace Chrome extension and website handle your data: what is read, what is sent, who processes it, how long it is kept and your choices.";

export const metadata: Metadata = {
  // `absolute` skips the "%s | TabPeace" template from the layout.
  title: { absolute: title },
  description,
  alternates: { canonical: "/privacy" },
  // A page's openGraph and twitter objects replace the layout's, so the shared
  // fields and the social image are repeated here.
  openGraph: {
    type: "website",
    url: "/privacy",
    siteName: site.name,
    title,
    description,
    locale: "en_US",
    images: [
      { url: "/opengraph-image", width: 1200, height: 630, alt: site.ogAlt },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    creator: site.xHandle,
    images: [{ url: "/twitter-image", alt: site.ogAlt }],
  },
  robots: { index: true, follow: true },
};

/** Turns **words** into bold text. */
function richText(text: string): ReactNode[] {
  return text
    .split("**")
    .map((part, i) =>
      i % 2 === 1 ? (
        <strong key={i} className="font-bold text-ink">
          {part}
        </strong>
      ) : (
        part
      ),
    );
}

function Block({ block, labelId }: { block: PolicyBlock; labelId: string }) {
  if (block.type === "paragraph") {
    return <p>{richText(block.text)}</p>;
  }

  if (block.type === "list") {
    return (
      <ul className="flex list-disc flex-col gap-2.5 pl-5 marker:text-ink">
        {block.items.map((item) => (
          <li key={item} className="pl-1">
            {richText(item)}
          </li>
        ))}
      </ul>
    );
  }

  // Focusable so keyboard users can scroll a wide table sideways.
  return (
    <div
      role="region"
      aria-labelledby={labelId}
      tabIndex={0}
      className="policy-table overflow-x-auto rounded-xl border-[3px] border-ink"
    >
      <table className="w-full min-w-[520px] border-collapse text-left text-[15px] leading-[1.5]">
        <thead>
          <tr className="bg-sand">
            {block.columns.map((column) => (
              <th
                key={column}
                scope="col"
                className="border-b-[3px] border-ink px-3.5 py-2.5 align-bottom font-bold text-ink [&:not(:first-child)]:border-l-2"
              >
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {block.rows.map(([first, ...rest]) => (
            <tr
              key={first}
              className="border-t-2 border-ink first:border-t-0"
            >
              <th
                scope="row"
                className="px-3.5 py-3 align-top font-semibold text-ink"
              >
                {richText(first)}
              </th>
              {rest.map((cell, i) => (
                <td
                  key={i}
                  className="border-l-2 border-ink px-3.5 py-3 align-top"
                >
                  {richText(cell)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function TocLinks() {
  return (
    <ul className="flex flex-col">
      {[policySummary, ...policySections].map((section) => (
        <li key={section.id}>
          <a
            href={`#${section.id}`}
            className="flex min-h-11 items-center rounded-[7px] px-2 py-1 text-[15px] font-semibold leading-snug underline-offset-4 hover:underline lg:min-h-8 lg:text-[14px]"
          >
            {section.heading}
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function PrivacyPage() {
  return (
    <Container
      as="main"
      id="main"
      className="policy flex flex-1 flex-col gap-5 sm:gap-7"
    >
      <div className="box relative isolate bg-bg px-6 pb-9 pt-[104px] text-center sm:pb-12 sm:pt-[128px]">
        <div
          aria-hidden="true"
          className="hero-bg pointer-events-none absolute inset-0 -z-10 rounded-[17px] sm:rounded-[25px]"
        />
        <h1 className="text-balance text-[clamp(32px,4.6vw,56px)] font-bold leading-[1.08] tracking-[-0.03em]">
          {policyTitle}
        </h1>
        <p className="mx-auto mt-4 max-w-[640px] text-balance break-words font-mono text-[13px] leading-[1.7] text-muted sm:text-[14px]">
          {policyEffectiveLine}
        </p>
      </div>

      <section
        aria-labelledby={policySummary.id}
        className="box bg-card p-6 sm:p-10"
      >
        <div className="mx-auto max-w-[50ch] text-base leading-[1.65] text-muted sm:text-[17px]">
          <h2
            id={policySummary.id}
            className="mb-4 scroll-mt-[120px] text-[26px] font-bold leading-[1.15] tracking-[-0.02em] text-ink sm:text-[30px]"
          >
            {policySummary.heading}
          </h2>
          <div className="flex flex-col gap-4 break-words">
            {policySummary.blocks.map((block, i) => (
              <Block key={i} block={block} labelId={policySummary.id} />
            ))}
          </div>
        </div>
      </section>

      <div className="flex flex-col gap-5 sm:gap-7 lg:grid lg:grid-cols-[280px_minmax(0,1fr)] lg:items-start">
        {/* Phones and tablets: collapsible, no JavaScript needed. */}
        <details className="policy-toc group box bg-card px-5 py-3 lg:hidden">
          <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 rounded-md text-base font-bold [&::-webkit-details-marker]:hidden">
            On this page
            <span
              aria-hidden="true"
              className="flex size-8 flex-none items-center justify-center border-2 border-ink bg-orange text-xl leading-none"
            >
              <span className="group-open:hidden">+</span>
              <span className="hidden group-open:inline">−</span>
            </span>
          </summary>
          <nav aria-label="On this page" className="pb-2 pt-2">
            <TocLinks />
          </nav>
        </details>

        {/* Desktop: stays in view under the navbar while reading. */}
        <nav
          aria-label="On this page"
          className="policy-toc box sticky top-[104px] hidden max-h-[calc(100vh-128px)] overflow-y-auto bg-card p-4 lg:block"
        >
          <p className="px-2 pb-2 text-base font-bold">On this page</p>
          <TocLinks />
        </nav>

        <article className="box bg-card p-6 sm:p-10 lg:py-12">
          <div className="mx-auto flex max-w-[50ch] flex-col gap-11 break-words text-base leading-[1.65] text-muted sm:gap-14 sm:text-[17px]">
            {policySections.map((section) => (
              <section
                key={section.id}
                aria-labelledby={section.id}
                className="flex flex-col gap-4"
              >
                {/* The anchor sits on the heading; the scroll margin keeps it
                    clear of the fixed navbar after a jump. */}
                <h2
                  id={section.id}
                  className="scroll-mt-[120px] text-balance text-[22px] font-bold leading-[1.2] tracking-[-0.02em] text-ink sm:text-[26px]"
                >
                  {section.heading}
                </h2>
                {section.blocks.map((block, i) => (
                  <Block key={i} block={block} labelId={section.id} />
                ))}
              </section>
            ))}
          </div>
        </article>
      </div>
    </Container>
  );
}
