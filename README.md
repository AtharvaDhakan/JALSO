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

The listener badge shows a real number: how many browsers are playing a song right now. Nothing is simulated or added on top. A browser joins when music starts, checks in with `/api/presence` every 12 seconds and leaves a few seconds after playback stops, or when the tab closes. Sessions that disappear unexpectedly expire after 35 seconds.

On a single Node.js server this works with no setup. **On Vercel it needs a shared store**, because Vercel can run several copies of the server and each one would only see its own listeners. Create an Upstash Redis database (Vercel → Storage) and set these environment variables, then redeploy:

```bash
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=
```

The same names are provided in `.env.example`. Vercel KV-compatible `KV_REST_API_URL` and `KV_REST_API_TOKEN` variables are also supported.

## Music

The playlist is defined in `app/data.js` — all 60 tracks from the Spotify playlist "Gujarati🤪", in exactly the order they are arranged there. Tracks can use:

- `src` for a file under `public/music`
- `yt` for a YouTube video ID
- `sp` for a Spotify track ID fallback

The player uses the first source it can stream, in that order. YouTube is the default because it plays the whole song for every visitor with no login, whereas Spotify only streams full tracks to listeners who are signed in with Premium. Every `yt` ID was checked against YouTube's oEmbed endpoint to confirm the video exists and permits embedding, and each `duration` is the real length of that video.

Every track has a full-length YouTube source, so none of them fall back to Spotify's 30-second preview. "Dholida Dhol Re Vagad" is an 87-second DJ edit on Spotify but only exists on YouTube as the full 8-minute recording by the same artist, so the queue shows the longer time.

Playback starts as early as the browser permits. Browsers block audible autoplay until the visitor interacts with the page, so the app attempts playback on load and otherwise starts on the first click, key or tap; a short hint appears if nothing has started after a few seconds. When a song ends the next one begins automatically.

Audio files dropped onto the page join the queue for the current browser session. Image files dropped onto the page become that browser's background.

## Reordering the queue

Open the queue and arrange it however you like. Drag a row by its grip, or use the up and down arrows on each row — those also work on touchscreens, where dragging is awkward. Reordering never interrupts playback: the track that is playing keeps playing from where it was, even when you move it.

Your arrangement is saved per browser and restored on the next visit. "Reset order" in the queue header returns everything to the order defined in `app/data.js`. The order is stored as positions rather than track names, so if you add songs to `data.js` later, your arrangement survives and the new tracks are appended at the end.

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
