# Against the Day: a reader's companion

An independent, static guide to Thomas Pynchon's novel, built with TypeScript and Vite. Its atlas is a thematic reading aid: route lines are not exact itineraries, and fictional or regional locations are labeled as approximate.

## Development

Use Node.js 20.19 or newer (Node 22 is used in deployment).

```sh
npm ci
npm run dev
npm run build
```

The production files are written to `dist/`. Literary entries live in `src/data/`. Use `/` to focus the guide's search.

## GitHub Pages

The Vite base path is `/against-the-day/`. Push to `main` and select **GitHub Actions** as the Pages source in the repository settings. The included workflow builds and deploys the site. Change the base path in `vite.config.ts` if deploying under a different repository path.
