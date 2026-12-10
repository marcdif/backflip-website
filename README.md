# backflip.to

My personal website, live at [backflip.to](https://backflip.to). It has my projects, a few small tools, and a little about me.

## Pages

| Route        | What's there                                                                |
| ------------ | --------------------------------------------------------------------------- |
| `/`          | Home page with links to everything else                                     |
| `/fitpad`    | FitPad, a simple tool for tracking workouts                                 |
| `/comictracker` | ComicTracker, a web app for cataloging a comic book collection |
| `/minecraft` | Plugins and software I wrote for the MCMagic / Palace Network Minecraft server |
| `/time`      | An exact clock that compares your device's time to the server's, with time zones and DST dates |
| `/about`     | About me                                                                    |
| `/api/time`  | Returns the server's current time (used by `/time`)                         |

Some pages are hidden. Their folders start with an underscore, which Next.js doesn't route, so they stay in the repo without showing up on the site:

- `src/app/_hytale`: Hytale mods. It's hidden until the mod descriptions are written.
- `src/app/_test-project`: an example project page I kept to copy from.

The comment at the top of each page explains how to show it again.

## Built with

- [Next.js](https://nextjs.org) 16 (App Router) and React 19
- TypeScript
- [Tailwind CSS](https://tailwindcss.com) 4

## Running it locally

You'll need Node.js 24 (or 20.9+).

```bash
npm install
npm run dev
```

Then open <http://localhost:3000>.

Other scripts:

```bash
npm run lint    # ESLint
npm run build   # production build
```

The project is set to Next.js's `standalone` output. After a build, the production server runs with `node .next/standalone/server.js`, but it needs `public/` and `.next/static` copied in next to it. The Docker image does that copy for you.

## Docker

The `Dockerfile` builds the site and packs it into a small Node image. The server inside listens on port **64721**.

```bash
docker build -t backflip-website .
docker run -d -p 64721:64721 backflip-website
```

To serve it on a different port on the host, change the first number, e.g. `-p 8080:64721`.

### Publishing an image

`build.sh` builds the image, tags it with the date and the current commit (for example `build-261209-143000-a1b2c3d`), and pushes it to my registry:

```bash
./build.sh
```

You need to be logged in to the registry first (`docker login`).

## Project layout

```
src/
  app/          pages and routes (one folder per page)
  components/   shared pieces: sidebar, page header, project sections
public/         images and other static files
```
