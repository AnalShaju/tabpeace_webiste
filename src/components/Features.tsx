import { features } from "@/data/features";
import FeatureMedia from "./FeatureMedia";

export default function Features() {
  return (
    <section
      id="features"
      aria-labelledby="features-title"
      className="scroll-mt-[100px] bg-bg pb-28 pt-24"
    >
      <div className="mx-auto w-full max-w-[1280px] px-6">
        <div className="flex flex-col items-center text-center">
          <p className="-rotate-1 rounded-full border-[3px] border-ink bg-orange px-4 py-1.5 font-mono text-[13px] font-bold uppercase tracking-[0.08em] shadow-hard-4">
            What it does
          </p>
          <h2
            id="features-title"
            className="mt-6 text-[36px] font-bold leading-[1.08] sm:text-[52px] tracking-[-0.03em]"
          >
            Say it. Watch your tabs sort.
          </h2>
        </div>

        <div className="mt-16 flex flex-col gap-[112px]">
          {features.map((feature, i) => (
            <article
              key={feature.number}
              className={`flex flex-col gap-8 min-[900px]:flex-row min-[900px]:items-center min-[900px]:gap-14 ${
                i % 2 === 1 ? "min-[900px]:flex-row-reverse" : ""
              }`}
            >
              <div className="min-[900px]:min-w-0 min-[900px]:flex-[1_1_0]">
                <span className="flex size-[52px] items-center justify-center rounded-[14px] border-[3px] border-ink bg-orange font-mono text-[19px] font-bold shadow-hard-4">
                  {feature.number}
                </span>
                <h3 className="mt-5 text-[28px] font-bold leading-[1.12] sm:text-[34px] tracking-[-0.02em]">
                  {feature.title}
                </h3>
                <p className="mt-4 max-w-[400px] text-base leading-[1.55] sm:text-[17px] text-muted">
                  {feature.body}
                </p>
              </div>
              <div className="min-w-0 min-[900px]:flex-[1.6_1_0]">
                <FeatureMedia feature={feature} priority={i === 0} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
