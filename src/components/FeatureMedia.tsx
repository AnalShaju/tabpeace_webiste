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
    <FeatureVideo
      src={feature.video.src}
      poster={feature.video.poster}
      label={feature.video.alt}
      priority={priority}
    />
  ) : (
    <DemoMock feature={feature} />
  );
}
