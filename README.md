# TabPeace landing page

Next.js (App Router), TypeScript and Tailwind CSS. Deploys to Vercel.

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build
```

## Unlock the Chrome button

The button is locked ("coming soon") until the extension is live. To unlock it,
set these two variables (locally in `.env.local`, on Vercel under
Project Settings, Environment Variables):

```
NEXT_PUBLIC_EXTENSION_LIVE=true
NEXT_PUBLIC_CHROME_STORE_URL=https://chromewebstore.google.com/detail/...
```

Both are needed. If the URL is empty the button stays locked. These values are
read at build time, so redeploy after changing them.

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
