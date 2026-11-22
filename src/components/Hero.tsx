import CtaButton, { isExtensionLive } from "./CtaButton";
import WaitlistForm from "./WaitlistForm";

export default function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="box relative isolate flex min-h-[calc(100vh-36px)] flex-col items-center justify-center bg-bg px-6 pb-10 pt-[104px] text-center supports-[height:100svh]:min-h-[calc(100svh-36px)] sm:min-h-[calc(100vh-40px)] sm:pb-14 sm:pt-28 sm:supports-[height:100svh]:min-h-[calc(100svh-40px)] [@media(min-height:1201px)]:min-h-[860px] [@media(min-height:1201px)]:supports-[height:100svh]:min-h-[860px]"
    >
      <div
        aria-hidden="true"
        className="hero-bg pointer-events-none absolute inset-0 z-0 rounded-[17px] sm:rounded-[25px]"
      />
      <div className="relative z-10 flex w-full flex-col items-center">
        <p className="-rotate-2 whitespace-nowrap rounded-full border-2 border-ink bg-card px-[14px] py-[7px] font-mono text-[11px] font-bold uppercase leading-none tracking-[0.05em] shadow-hard-4 max-[340px]:text-[10px] sm:px-4 sm:py-1.5 sm:text-[13px] sm:leading-normal sm:tracking-[0.08em]">
          For people with a lot of tabs
        </p>

        <h1
          id="hero-title"
          className="mt-[18px] max-w-[900px] text-balance text-[clamp(32px,4.6vw,62px)] font-bold leading-[1.08] tracking-[-0.03em] sm:mt-6 sm:text-[clamp(34px,4.6vw,62px)]"
        >
          A{" "}
          <span className="inline-block -my-[2px] -rotate-[1.5deg] rounded-[0.18em] border-2 border-ink bg-orange px-[0.2em] pb-[0.04em] leading-none shadow-[0.07em_0.07em_0_#1c1b17] sm:-my-[3px] sm:border-[3px]">
            smarter
          </span>{" "}
          way to <br className="hidden sm:block" />
          handle too many tabs.
        </h1>

        <p className="mt-[21px] max-w-[340px] text-balance text-base leading-[1.6] text-muted sm:mt-7 sm:max-w-[520px] sm:text-[18px]">
          No dragging, sorting, or creating groups by hand. Just type what you
          need and let TabPeace handle it.
        </p>

        <div
          id="waitlist"
          className="mt-[30px] flex w-full scroll-mt-28 justify-center sm:mt-10"
        >
          {isExtensionLive ? (
            <div className="flex w-full max-w-[340px] justify-center sm:w-auto sm:max-w-none">
              <CtaButton size="lg" />
            </div>
          ) : (
            <WaitlistForm />
          )}
        </div>

        <p className="mt-3 max-w-[300px] text-balance text-center font-mono text-[12px] text-muted sm:mt-4 sm:max-w-none sm:text-[13px] sm:opacity-85">
          {isExtensionLive
            ? "Free to start. Works in Chrome on desktop."
            : "One email when it launches. No spam."}
        </p>
      </div>
    </section>
  );
}
