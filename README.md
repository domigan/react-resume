# react-resume

Colin Baillie's portfolio ([colinbaillie.com](https://www.colinbaillie.com)), built with Next.js, React, and TypeScript.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Before pushing, run `npm run lint` and `npm run build`. Pushing to `main` deploys to Vercel.

## Editing content

- Experience, projects, skills, and case studies: `src/app/colin.data.ts`
- Page layout and copy: `src/app/page.tsx` and `src/app/globals.css`
- Project screenshots: `public/img/projects/`
- Résumé PDF: `public/Colin_Baillie_Resume_2026.pdf`

## Discius

Visit `/discius` to browse trending Audius tracks by genre or search for tracks
and artists. Selecting a track starts a queue from the current results; use
the player controls to pause, seek, adjust volume, or move between tracks.
A compact player stays at the bottom of the screen when the main controls are
scrolled out of view. Browsing or searching again does not interrupt the current
queue. Streaming and discovery require a connection to Audius.

## Monitoring

[Vercel Speed Insights](https://vercel.com/docs/speed-insights) collects real-user
performance data. It must also be enabled for the project in the Vercel dashboard.
