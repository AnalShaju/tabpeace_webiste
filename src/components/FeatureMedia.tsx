import type { Feature } from "@/data/features";
import DemoMock from "./DemoMock";
import FeatureVideo from "./FeatureVideo";

export default function FeatureMedia({ feature }: { feature: Feature }) {
  return feature.video ? (
    <FeatureVideo
      src={feature.video.src}
      poster={feature.video.poster}
      label={feature.video.alt}
    />
  ) : (
    <DemoMock feature={feature} />
  );
}
