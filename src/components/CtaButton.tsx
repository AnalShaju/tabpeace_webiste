const flag = process.env.NEXT_PUBLIC_EXTENSION_LIVE === "true";
export const storeUrl = process.env.NEXT_PUBLIC_CHROME_STORE_URL;

/** Live only when the flag is on AND a store URL exists. */
export const isExtensionLive = flag && Boolean(storeUrl);

const sizes = {
  lg: "w-full gap-3 rounded-[14px] px-4 py-4 text-base shadow-hard-6 sm:w-auto sm:px-[30px] sm:text-[17px]",
  sm: "min-h-11 gap-2 px-4 text-[15px] rounded-xl shadow-hard-3",
} as const;

function LockIcon({ size }: { size: number }) {
  return (
    <svg
      aria-hidden="true"
      className="hidden shrink-0 min-[380px]:block"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="4" y="11" width="16" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </svg>
  );
}

export default function CtaButton({ size = "lg" }: { size?: "lg" | "sm" }) {
  const base = `inline-flex items-center justify-center whitespace-nowrap border-[3px] border-ink font-bold ${sizes[size]}`;

  if (isExtensionLive) {
    const hover =
      size === "lg"
        ? "motion-safe:hover:translate-x-[3px] motion-safe:hover:translate-y-[3px] motion-safe:hover:shadow-hard-3"
        : "motion-safe:hover:translate-x-[2px] motion-safe:hover:translate-y-[2px] motion-safe:hover:shadow-[1px_1px_0_#1c1b17]";
    return (
      <a
        href={storeUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`${base} bg-orange text-ink motion-safe:transition-[transform,box-shadow] ${hover}`}
      >
        Add to Chrome
      </a>
    );
  }

  return (
    <button
      type="button"
      disabled
      aria-disabled="true"
      className={`${base} cursor-not-allowed bg-locked text-muted`}
    >
      <LockIcon size={size === "lg" ? 20 : 16} />
      {size === "lg" ? "Add to Chrome · coming soon" : "Coming soon"}
    </button>
  );
}
