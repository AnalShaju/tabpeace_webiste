import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/Container";

export const metadata: Metadata = {
  title: "Privacy (draft) – TabPeace",
  description: "What TabPeace collects and sends. This page is a draft.",
};

const sections = [
  {
    title: "What we collect and send",
    body: (
      <p>
        When you make a request, TabPeace sends your instruction plus the title
        and domain of each tab. Query strings are stripped. Page contents are
        never read or sent.
      </p>
    ),
  },
  {
    title: "Accounts",
    body: (
      <p>
        You don&apos;t need an account for your first request. After that, you
        sign in with Google and get 10 free chats every month. TabPeace stores
        your email and your monthly usage count.
      </p>
    ),
  },
  {
    title: "Usage analytics",
    body: (
      <p>
        TabPeace tracks anonymous usage events like “installed” or “approved”.
        These events never include tab content.
      </p>
    ),
  },
  {
    title: "Contact",
    body: (
      <p>
        Questions about privacy? Write to{" "}
        <a
          href="mailto:hello.tabpeace@gmail.com"
          className="font-semibold underline underline-offset-4"
        >
          hello.tabpeace@gmail.com
        </a>
        .
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <Container as="main" className="flex-1">
      <div className="box bg-bg px-6 pb-12 pt-28 sm:px-12 sm:pb-16 sm:pt-32">
        <div className="max-w-[820px]">
          <p className="inline-block -rotate-2 rounded-full border-2 border-ink bg-orange px-4 py-1.5 font-mono text-[13px] font-bold uppercase tracking-[0.08em] shadow-hard-4">
            Draft
          </p>
          <h1 className="mt-6 text-[clamp(32px,5.1vw,60px)] font-bold leading-[1.05] tracking-[-0.03em]">
            Privacy
          </h1>
          <p className="mt-4 max-w-[600px] text-base leading-[1.55] text-muted">
            This page is a draft. It describes what TabPeace does today and will
            be expanded before launch. The short version is also in the{" "}
            <Link
              href="/#privacy-faq"
              className="font-semibold underline underline-offset-4"
            >
              FAQ
            </Link>
            .
          </p>

          <div className="mt-12 flex flex-col gap-6">
            {sections.map((s) => (
              <section
                key={s.title}
                className="rounded-[14px] border-[3px] border-ink bg-card p-6 shadow-hard-5"
              >
                <h2 className="text-xl font-bold tracking-[-0.02em]">
                  {s.title}
                </h2>
                <div className="mt-3 max-w-[640px] text-[15px] leading-[1.6] text-muted">
                  {s.body}
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>
    </Container>
  );
}
