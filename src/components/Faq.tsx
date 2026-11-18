/** FAQ content. Edit the questions and answers here. */
const faqs: { q: string; a: string }[] = [
  {
    q: "What does TabPeace do?",
    a: "You type what you're working on, in plain words. TabPeace proposes Chrome tab groups for your open tabs, and you approve or dismiss them.",
  },
  {
    q: "Will it change my tabs without asking?",
    a: "No. It shows you what it plans to do first, and nothing moves until you approve. You can undo it afterwards.",
  },
  {
    q: "When can I get it?",
    a: "Soon, on the Chrome Web Store. The “Add to Chrome” button at the top unlocks the day it goes live.",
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
            className="group scroll-mt-[100px] rounded-xl border-[3px] border-ink bg-bg px-5 py-4 shadow-hard-4"
          >
            <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 rounded-md text-base font-bold leading-snug [&::-webkit-details-marker]:hidden">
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
