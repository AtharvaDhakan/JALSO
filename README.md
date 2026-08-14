# જલસો · JALSO

JALSO is a Next.js listening room for Gujarati folk, garba and film music. It combines a full-screen courtyard scene with a centered wordmark, live listener presence, a responsive glass player, a queue, keyboard shortcuts and drag-and-drop support.

## Run locally

Install the dependencies once:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open <http://localhost:3000>. VS Code Go Live is not required.

To test the production version:

```bash
npm run build
npm run start
```

## Live listener count

The listener badge is connected to `/api/presence`. A browser joins when music starts, sends a heartbeat every 12 seconds and leaves when playback stops or the tab closes. Sessions that disappear unexpectedly expire automatically after 35 seconds.

The built-in server store works locally and on a single persistent Node.js server. For an accurate shared count across multiple serverless instances, create an Upstash Redis database and set these deployment environment variables:

```bash
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=
```

The same names are provided in `.env.example`. Vercel KV-compatible `KV_REST_API_URL` and `KV_REST_API_TOKEN` variables are also supported.

## Music

The playlist is defined in `app/data.js`. Tracks can use:

- `src` for a file under `public/music`
- `yt` for a YouTube video ID
- `sp` for a Spotify track ID fallback

Audio files dropped onto the page join the queue for the current browser session. Image files dropped onto the page become that browser's background.

## Keyboard controls

| Key | Action |
| --- | --- |
| `Space` or `K` | Play or pause |
| `←` / `→` | Previous or next track |
| `Shift` + `←` / `→` | Seek backward or forward 10 seconds |
| `↑` / `↓` | Change volume |
| `M` | Mute or unmute |
| `Esc` | Close the queue |

## Main files

- `app/JalsoPlayer.js` — player UI, playback and listener heartbeat
- `app/api/presence/route.js` — live listener endpoint
- `app/data.js` — branding, links and playlist
- `app/globals.css` — layout and visual styling
- `public/assets/assetsbg.jpg` — courtyard background

## Deployment

The app can be deployed to any host that supports a Next.js Node.js server. Use `npm run build` as the build command and `npm run start` as the start command.
