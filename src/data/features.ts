export type Tint = "blue" | "green" | "orange" | "plain";

/** CSS color for each tint. "plain" is an ungrouped tab. */
export const TINT_VAR: Record<Tint, string> = {
  blue: "var(--color-chrome-blue)",
  green: "var(--color-chrome-green)",
  orange: "var(--color-orange)",
  plain: "var(--color-card)",
};

export type StripItem =
  | { kind: "chip"; label: string; tint: Exclude<Tint, "plain"> }
  | { kind: "tab"; label: string; tint: Tint; closes?: boolean };

export type ProposalLine = { label: string; dot?: Tint };

export type FeatureVideo = {
  src: string;
  poster: string;
  alt: string;
};

export type FeatureChip = {
  label: string;
  color: string;
  rotate: number;
  left: string;
  top: string;
};

export type Feature = {
  number: string;
  title: string;
  body: string;
  typed: string;
  strip: StripItem[];
  proposal: {
    lines: ProposalLine[];
    actions: { label: string; primary?: boolean }[];
  };
  done: string;
  /** Decorative tags laid over the top-left corner of the video. */
  chips?: FeatureChip[];
  /** Set this to swap the animated mock for a real recording. */
  video?: FeatureVideo;
};

const approve = [{ label: "Approve", primary: true }, { label: "Dismiss" }];

export const features: Feature[] = [
  {
    number: "01",
    title: "Say what you're working on",
    body: "Plain words, no commands to learn. Ask for something like “put all my docs in one group” and TabPeace groups them by meaning, even across different websites.",
    typed: "Put all my docs in one group",
    strip: [
      { kind: "chip", label: "Docs", tint: "blue" },
      { kind: "tab", label: "github", tint: "blue" },
      { kind: "tab", label: "react", tint: "blue" },
      { kind: "tab", label: "mdn", tint: "blue" },
      { kind: "tab", label: "tailwind", tint: "blue" },
      { kind: "tab", label: "nextjs", tint: "blue" },
      { kind: "tab", label: "stackoverflow", tint: "plain" },
      { kind: "tab", label: "youtube", tint: "plain" },
      { kind: "tab", label: "hn", tint: "plain" },
    ],
    proposal: {
      lines: [
        { label: "Docs · 5 tabs", dot: "blue" },
        { label: "Everything else · unchanged", dot: "plain" },
      ],
      actions: approve,
    },
    done: "Done. 1 group made.",
    chips: [
      { label: "Docs", color: "#8AB4F8", rotate: -5, left: "2%", top: "1%" },
    ],
    video: {
      src: "/videos/feature-01-docs-v2.mp4",
      poster: "/posters/feature-01-docs-poster-v2.png",
      alt: "TabPeace grouping five docs tabs into one Docs group after a typed request",
    },
  },
  {
    number: "02",
    title: "Split study from coding",
    body: "Name the groups you want. TabPeace shows what goes where, and which tabs it leaves alone, before anything moves.",
    typed: "Leave college tabs alone",
    strip: [
      { kind: "chip", label: "Coding", tint: "blue" },
      { kind: "tab", label: "github", tint: "blue" },
      { kind: "tab", label: "mdn", tint: "blue" },
      { kind: "chip", label: "Reading", tint: "orange" },
      { kind: "tab", label: "blog", tint: "orange" },
      { kind: "tab", label: "news", tint: "orange" },
      { kind: "tab", label: "canvas", tint: "plain" },
      { kind: "tab", label: "lms", tint: "plain" },
    ],
    proposal: {
      lines: [
        { label: "Coding · 2 tabs", dot: "blue" },
        { label: "Reading · 2 tabs", dot: "orange" },
        { label: "College · skipped", dot: "plain" },
      ],
      actions: approve,
    },
    done: "Done. College tabs untouched.",
    chips: [
      { label: "Study", color: "#81C995", rotate: -5, left: "2%", top: "1%" },
      { label: "Coding", color: "#F28B82", rotate: 4, left: "17%", top: "2.5%" },
    ],
    video: {
      src: "/videos/feature-02-separate-v2.mp4",
      poster: "/posters/feature-02-separate-poster-v2.png",
      alt: "TabPeace sorting coding and reading tabs into separate groups while leaving college tabs alone",
    },
  },
  {
    number: "03",
    title: "Close the duplicates",
    body: "Ask it to find repeats. TabPeace keeps the copy you used most recently and shows what it will close. Nothing closes until you approve, and Undo brings them back.",
    typed: "Find duplicate tabs",
    strip: [
      { kind: "tab", label: "github", tint: "plain" },
      { kind: "tab", label: "docs", tint: "plain" },
      { kind: "tab", label: "docs", tint: "plain", closes: true },
      { kind: "tab", label: "mdn", tint: "plain" },
      { kind: "tab", label: "docs", tint: "plain", closes: true },
      { kind: "tab", label: "notes", tint: "plain" },
      { kind: "tab", label: "canvas", tint: "plain" },
    ],
    proposal: {
      lines: [{ label: "2 exact duplicates of “docs”. The newest copy stays." }],
      actions: [{ label: "Close 2", primary: true }, { label: "Dismiss" }],
    },
    done: "Done. 2 tabs closed.",
    video: {
      src: "/videos/feature-03-duplicates-v2.mp4",
      poster: "/posters/feature-03-duplicates-poster-v2.png",
      alt: "TabPeace finding two duplicate tabs and closing them after approval",
    },
  },
];
