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
      className="box grid scroll-mt-[100px] gap-8 bg-card p-6 sm:p-14 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] md:gap-12"
    >
      <div className="flex flex-col items-start">
        <p className="rounded-full border-[3px] border-ink bg-chrome-blue px-4 py-1.5 font-mono text-[13px] font-bold uppercase tracking-[0.08em] shadow-hard-4">
          FAQ
        </p>
        <h2
          id="faq-title"
          className="mt-5 text-balance text-[30px] font-bold leading-[1.08] tracking-[-0.03em] sm:text-[38px]"
        >
          Questions, answered.
        </h2>
      </div>

      <div className="flex flex-col gap-3.5">
        {faqs.map((item) => (
          <details
            key={item.q}
            id={item.id}
            className="group scroll-mt-[100px] rounded-xl border-[3px] border-ink bg-bg px-5 py-4 shadow-hard-4"
          >
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 rounded-md text-base font-bold leading-snug [&::-webkit-details-marker]:hidden">
              {item.q}
              <span
                aria-hidden="true"
                className="flex size-8 flex-none items-center justify-center border-2 border-ink bg-orange text-xl leading-none"
              >
                <span className="group-open:hidden">+</span>
                <span className="hidden group-open:inline">−</span>
              </span>
            </summary>
            <p className="max-w-[640px] pt-3 text-[15px] leading-[1.6] text-muted">
              {item.a}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
