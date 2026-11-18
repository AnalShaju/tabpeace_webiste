import { ImageResponse } from "next/og";
import { LogoMark } from "@/lib/logo-mark";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(<LogoMark size={32} radius={8} border={2} />, {
    ...size,
  });
}
