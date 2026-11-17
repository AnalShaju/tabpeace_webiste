import CtaButton, { isExtensionLive } from "./CtaButton";

export default function Hero() {
  return (
    <section className="bg-dots">
      <div className="mx-auto flex w-full max-w-[1120px] flex-col items-center px-6 pb-20 pt-24 text-center sm:pb-28">
        <p className="-rotate-2 rounded-full border-2 border-ink bg-card px-4 py-1.5 font-mono text-[13px] font-bold uppercase tracking-[0.08em] shadow-hard-4">
          For people with 30+ tabs open
        </p>

        <h1 className="mt-8 text-balance text-[clamp(36px,7.1vw,96px)] font-bold leading-[1.05] tracking-[-0.035em]">
          Make peace with your{" "}
          <span className="inline-block -rotate-[1.5deg] rounded-[14px] border-[3px] border-ink bg-orange px-4 shadow-hard-7">
            tabs.
          </span>
        </h1>

        <p className="mt-8 max-w-[520px] text-balance text-base leading-[1.55] text-muted sm:text-[18px]">
          Tell TabPeace what you&apos;re working on. It sorts your open tabs
          into Chrome&apos;s own tab groups, and changes nothing until you
          approve.
        </p>

        <div className="mt-10 flex flex-col items-center gap-4">
          <CtaButton size="lg" />
          <p className="font-mono text-[13px] text-muted">
            {isExtensionLive
              ? "Free to start. Works in Chrome on desktop."
              : "Not live yet. Launching soon on the Chrome Web Store."}
          </p>
        </div>
      </div>
    </section>
  );
}
