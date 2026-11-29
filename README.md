# TabPeace landing page

Next.js (App Router), TypeScript and Tailwind CSS. Deploys to Vercel.

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build
```

## Chrome Web Store link

Every "Add to Chrome" button uses `storeUrl` in `src/lib/site.ts`. Change it
there.

## Add feature videos

Each feature row shows an animated mock when it has no video. The three current features use real videos. Adding a video is
a data change only:

1. Drop the files in `public/videos/` (an `.mp4`) and `public/posters/` (a 16:9 poster).
2. In `src/data/features.ts`, add a `video` field to the feature:

```ts
video: {
  src: "/videos/group-docs.mp4",
  poster: "/posters/group-docs.png",
  alt: "TabPeace grouping five docs tabs after a typed request",
},
```

The video is muted and looped, and only plays while on screen. If the visitor
prefers reduced motion, it never plays: they see only the poster. The file is
requested only when the row is near the viewport (the first row loads right
away).
