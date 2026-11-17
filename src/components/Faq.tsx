const faqs = [
  {
    id: "privacy-faq",
    q: "What leaves my browser?",
    a: "Your instruction plus the title and domain of each tab. Query strings are stripped, and page contents are never read or sent. Anonymous usage events like “installed” or “approved” are tracked, and they never include tab content.",
  },
  {
    q: "Will it change my tabs without asking?",
    a: "No. TabPeace shows a preview first, and nothing is grouped or closed until you approve it. Every change can be undone.",
  },
  {
    q: "Do I need an account?",
    a: "Not for your first request. After that, you sign in with Google and get 10 free chats every month. TabPeace stores your email and your monthly usage count.",
  },
  {
    q: "Does it touch pinned tabs or my existing groups?",
    a: "Pinned tabs and other windows are skipped by default. Existing groups change only when you ask. You can also say “don't touch my college tabs” and they are left out entirely.",
  },
  {
    q: "How is this different from Chrome's own tab groups?",
    a: "TabPeace uses Chrome's native groups, so they live in your tab bar as usual. The difference is who does the sorting: you describe what you're working on in plain words, and it proposes the groups, names and colors for you.",
  },
];

export default function Faq() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="mx-auto w-full max-w-[820px] scroll-mt-[100px] px-6 py-24"
    >
      <div className="flex flex-col items-center text-center">
        <p className="rotate-2 rounded-full border-2 border-ink bg-card px-4 py-1.5 font-mono text-[13px] font-bold uppercase tracking-[0.08em] shadow-hard-4">
          FAQ
        </p>
        <h2
          id="faq-title"
          className="mt-6 text-balance text-[30px] font-bold leading-[1.08] sm:text-[38px] tracking-[-0.03em]"
        >
          Questions, answered.
        </h2>
      </div>

      <div className="mt-12 flex flex-col gap-5">
        {faqs.map((item) => (
          <details
            key={item.q}
            id={item.id}
            className="group scroll-mt-6 rounded-[14px] border-[3px] border-ink bg-card shadow-hard-5"
          >
            <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 rounded-[11px] px-5 py-3 text-base font-bold leading-snug [&::-webkit-details-marker]:hidden">
              {item.q}
              <span
                aria-hidden="true"
                className="flex size-8 flex-none items-center justify-center border-2 border-ink bg-orange text-xl leading-none"
              >
                <span className="group-open:hidden">+</span>
                <span className="hidden group-open:inline">−</span>
              </span>
            </summary>
            <p className="px-5 pb-5 text-[15px] leading-[1.6] text-muted">
              {item.a}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
