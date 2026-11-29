import { site } from "@/lib/site";

const hoverLarge =
  "motion-safe:hover:translate-x-[3px] motion-safe:hover:translate-y-[3px] motion-safe:hover:shadow-hard-3";
const hoverSmall =
  "motion-safe:hover:translate-x-[2px] motion-safe:hover:translate-y-[2px] motion-safe:hover:shadow-[1px_1px_0_#1c1b17]";

// "lg" is the hero button. "bar" sits in the navbar from 720px up; phones get
// "menu", the full-width last item of the menu panel.
const sizes = {
  lg: `inline-flex w-full rounded-[14px] border-[3px] px-4 py-4 text-base shadow-hard-6 sm:w-auto sm:px-[30px] sm:text-[17px] ${hoverLarge}`,
  bar: `hidden rounded-[7px] border-2 px-[14px] py-[7px] text-[12px] leading-4 shadow-hard-2 min-[720px]:inline-flex min-[720px]:text-[13px] ${hoverSmall}`,
  menu: `mt-[10px] inline-flex min-h-12 w-full rounded-[7px] border-[3px] px-4 py-3 text-[15px] shadow-hard-3 min-[720px]:hidden ${hoverSmall}`,
} as const;

/** The one "Add to Chrome" button. Opens the store listing in a new tab. */
export default function CtaButton({
  size = "lg",
  onClick,
}: {
  size?: keyof typeof sizes;
  onClick?: () => void;
}) {
  return (
    <a
      href={site.storeUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className={`items-center justify-center whitespace-nowrap border-ink bg-orange font-bold text-ink motion-safe:transition-[transform,box-shadow] ${sizes[size]}`}
    >
      Add to Chrome
    </a>
  );
}
