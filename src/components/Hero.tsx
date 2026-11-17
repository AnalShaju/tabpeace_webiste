import CtaButton, { isExtensionLive } from "./CtaButton";

export default function Hero() {
  return (
    <section
      id="hero"
      className="box relative isolate flex min-h-[calc(100vh-36px)] flex-col items-center justify-center bg-bg px-6 pb-10 pt-[104px] text-center supports-[height:100svh]:min-h-[calc(100svh-36px)] sm:min-h-[calc(100vh-40px)] sm:pb-14 sm:pt-28 sm:supports-[height:100svh]:min-h-[calc(100svh-40px)] [@media(min-height:1201px)]:min-h-[860px] [@media(min-height:1201px)]:supports-[height:100svh]:min-h-[860px]"
    >
      <div
        aria-hidden="true"
        className="hero-bg pointer-events-none absolute inset-0 z-0 rounded-[17px] sm:rounded-[25px]"
      />
      <div className="relative z-10 flex w-full flex-col items-center">
        <p className="-rotate-2 rounded-full border-2 border-ink bg-card px-4 py-1.5 font-mono text-[13px] font-bold uppercase tracking-[0.08em] shadow-hard-4">
          For people with 30+ tabs open
        </p>

        <h1 className="mt-[18px] text-balance text-[clamp(36px,5vw,68px)] font-bold leading-[1.04] tracking-[-0.035em] sm:mt-6 sm:text-[clamp(40px,5vw,68px)]">
          <span className="block">Make peace</span>
          <span className="block">
            with your{" "}
            <span className="inline-block -my-[2px] -rotate-[1.5deg] rounded-[0.18em] border-2 border-ink bg-orange px-[0.2em] pb-[0.04em] leading-none shadow-[0.07em_0.07em_0_#1c1b17] sm:-my-[3px] sm:border-[3px]">
              tabs.
            </span>
          </span>
        </h1>

        <p className="mt-[21px] max-w-[340px] text-balance text-base leading-[1.6] text-muted sm:mt-7 sm:max-w-[560px] sm:text-[18px]">
          Tell TabPeace what you&apos;re working on. It sorts your open tabs
          into Chrome&apos;s own tab groups, and changes nothing until you
          approve.
        </p>

        <div className="mt-[30px] flex w-full max-w-[340px] justify-center sm:mt-10 sm:w-auto sm:max-w-none">
          <CtaButton size="lg" />
        </div>

        <p className="mt-3 font-mono text-[13px] text-muted opacity-85 sm:mt-4">
          {isExtensionLive
            ? "Free to start. Works in Chrome on desktop."
            : "Not live yet. Launching soon on the Chrome Web Store."}
        </p>
      </div>
    </section>
  );
}
