/**
 * The Privacy Policy text. Edit the wording here; the page in
 * src/app/privacy/page.tsx only handles how it looks.
 *
 * Words in double curly braces are blanks still to be filled in. `npm run
 * build` stops while any are left (scripts/check-policy-placeholders.mjs).
 * Text between ** and ** is shown in bold.
 */

export type PolicyBlock =
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[] }
  | { type: "table"; columns: string[]; rows: string[][] };

export type PolicySection = {
  /** Used for the link anchor, e.g. /privacy#security */
  id: string;
  heading: string;
  blocks: PolicyBlock[];
};

export const policyTitle = "TabPeace Privacy Policy";

export const policyEffectiveLine =
  "Contact: hello.tabpeace@gmail.com";

export const policySummary: PolicySection = {
  id: "in-short",
  heading: "In short",
  blocks: [
    {
      type: "paragraph",
      text: "TabPeace organizes your open tabs when you ask it to. To do that, it sends what you type, and sometimes the titles and website names of your open tabs, to our server and an AI provider. It never reads web page contents or your browsing history, and we don't sell your data.",
    },
  ],
};

export const policySections: PolicySection[] = [
  {
    id: "what-we-read",
    heading: "What TabPeace reads",
    blocks: [
      {
        type: "paragraph",
        text: "In your current window: each tab's title, address, group and pinned state, and your recently closed tabs (so Undo works). It does not read page contents, cookies, passwords or form data. Nothing changes in your browser until you approve it.",
      },
    ],
  },
  {
    id: "what-is-sent",
    heading: "What is sent, and to whom",
    blocks: [
      {
        type: "paragraph",
        text: "When you make a request, TabPeace sends what you typed and a random install ID. If the request needs your tabs, it also sends each tab's title and website name (like github.com), but not the full address. Nothing is sent until you ask. This goes to our server and to the AI and hosting providers we use to process your request. Page titles are written by websites and can contain personal details, and we can't filter them.",
      },
    ],
  },
  {
    id: "what-we-store",
    heading: "What we store",
    blocks: [
      {
        type: "paragraph",
        text: "Only a random install ID, a count of AI tasks in a rolling 30-day period, and the dates for that record, to apply the free limit. We delete it 13 months after your last AI task. We don't store what you type, your tab titles or the results. Undo information stays on your computer until you finish or close the browser.",
      },
    ],
  },
  {
    id: "what-we-dont-do",
    heading: "What we don't do",
    blocks: [
      {
        type: "paragraph",
        text: "We don't sell your data, show ads, read page contents or track you across websites.",
      },
    ],
  },
  {
    id: "deleting-your-data",
    heading: "Deleting your data",
    blocks: [
      {
        type: "paragraph",
        text: "To delete your usage record, email hello.tabpeace@gmail.com with the install ID shown on the Usage screen. If you joined the waitlist, email us to remove your address. Uninstalling TabPeace removes what is stored on your computer.",
      },
    ],
  },
  {
    id: "contact",
    heading: "Contact",
    blocks: [
      {
        type: "paragraph",
        text: "hello.tabpeace@gmail.com",
      },
    ],
  },
];
