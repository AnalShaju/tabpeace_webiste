import type { Feature } from "@/data/features";
import DemoMock from "./DemoMock";
import FeatureVideo from "./FeatureVideo";

export default function FeatureMedia({
  feature,
  priority = false,
}: {
  feature: Feature;
  priority?: boolean;
}) {
  return feature.video ? (
    <div className="relative">
      <FeatureVideo
        src={feature.video.src}
        poster={feature.video.poster}
        label={feature.video.alt}
        priority={priority}
      />
      {feature.chips?.map((chip) => (
        <span
          key={chip.label}
          aria-hidden="true"
          className="absolute rounded-[9px] border-2 border-ink px-1.5 py-0.5 font-mono text-[10px] font-bold sm:px-[15px] sm:py-[5px] sm:text-[17px] text-ink shadow-hard-3"
          style={{
            background: chip.color,
            left: chip.left,
            top: chip.top,
            transform: `rotate(${chip.rotate}deg)`,
          }}
        >
          {chip.label}
        </span>
      ))}
    </div>
  ) : (
    <DemoMock feature={feature} />
  );
}
