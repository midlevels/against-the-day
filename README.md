# Against the Day: a reader's companion

An independent, static guide to Thomas Pynchon's novel, built with TypeScript and Vite. Its atlas is a thematic reading aid: route lines are not exact itineraries, and fictional or regional locations are labeled as approximate.

## Development

Use Node.js 20.19 or newer (Node 22 is used in deployment).

```sh
npm ci
npm run dev
npm run build
```

The production files are written to `dist/`. Literary entries live in `src/data/`. Character first-appearance page references use the U.S. edition; pagination varies by edition. Use `/` to focus the guide's search.

The chronology separates historical events from fictional episodes and uses approximate dates where the novel does not establish one. The reference desk includes sources for further reading; the comparative triptych is a critical framework, not an author-designated series.

## Run the downloadable ZIP

Extract the compiled ZIP into a directory, open a terminal in that directory, and run:

```sh
python3 -m http.server 8000
```

Open <http://localhost:8000/>. Python is only needed to serve the files; Node.js is not required to run the compiled site.

To make a portable ZIP from the source, install dependencies as above, then run:

```sh
npm run build -- --base=./
(cd dist && zip -r ../against-the-day-site.zip .)
```

The relative base makes the ZIP work from any directory. A normal `npm run build` retains the GitHub Pages base path.

## Map data

The atlas uses public-domain 1:110m land polygons from [Natural Earth](https://www.naturalearthdata.com/), rounded to 0.01 degrees and projected locally. The Mercator map is cropped at 80°N and 60°S; routes and fictional locations remain interpretive.

The masthead uses a scan of a [1920 Tibetan postage stamp](https://commons.wikimedia.org/wiki/File:1920tibet8t.jpg), marked public domain on Wikimedia Commons. The accompanying inscription གངས་སེང་གེ means "[snow lion](https://en.wikipedia.org/wiki/Snow_Lion)" and is separate from the stamp's own lettering.

## GitHub Pages

The Vite base path is `/against-the-day/`. Push to `main` and select **GitHub Actions** as the Pages source in the repository settings. The included workflow builds and deploys the site. Change the base path in `vite.config.ts` if deploying under a different repository path.
