import { features } from "@/data/features";
import FeatureMedia from "./FeatureMedia";
import StackCard from "./StackCard";

export default function Features() {
  return (
    <section
      id="features"
      aria-labelledby="features-title"
      className="scroll-mt-[100px] pt-12 sm:pt-16"
    >
      <div className="mb-10 flex flex-col items-center text-center">
        <p className="-rotate-1 rounded-full border-[3px] border-ink bg-orange px-4 py-1.5 font-mono text-[13px] font-bold uppercase tracking-[0.08em] shadow-hard-4">
          What it does
        </p>
        <h2
          id="features-title"
          className="mt-5 text-[36px] font-bold leading-[1.08] tracking-[-0.03em] sm:text-[52px]"
        >
          Say it. Watch your tabs sort.
        </h2>
      </div>

      <div className="flex flex-col gap-6 min-[768px]:gap-7">
        {features.map((feature, i) => (
          <StackCard
            key={feature.number}
            index={i}
            className={`box flex flex-col justify-start gap-4 bg-bg p-5 min-[768px]:min-h-[min(72svh,640px)] min-[768px]:justify-center min-[768px]:gap-12 min-[768px]:p-12 min-[900px]:flex-row min-[900px]:items-center ${
              i % 2 === 1 ? "min-[900px]:flex-row-reverse" : ""
            }`}
          >
            <div className="min-[900px]:min-w-0 min-[900px]:flex-[1_1_0]">
              <span className="flex size-[50px] items-center justify-center rounded-[13px] border-[3px] border-ink bg-orange font-mono text-[19px] font-bold shadow-hard-4">
                {feature.number}
              </span>
              <h3 className="mt-3 text-[26px] font-bold leading-[1.12] tracking-[-0.02em] min-[768px]:mt-5 min-[768px]:text-[34px]">
                {feature.title}
              </h3>
              <p className="mt-2 max-w-[400px] text-[15px] leading-[1.5] text-muted min-[768px]:mt-4 min-[768px]:text-[17px] min-[768px]:leading-[1.55]">
                {feature.body}
              </p>
            </div>
            <div className="min-w-0 min-[900px]:flex-[1.6_1_0]">
              <FeatureMedia feature={feature} priority={i === 0} />
            </div>
          </StackCard>
        ))}
        <div aria-hidden="true" className="stack-spacer" />
      </div>
    </section>
  );
}
