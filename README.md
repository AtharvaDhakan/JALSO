# જલસો · JALSO

A one-page listening room, built in the shape of [saloon.wtf](https://saloon.wtf) —
fixed photo background, clock top-left, live counter top-centre, link pills top-right,
big wordmark, glass player at the bottom — re-themed around a Gujarati courtyard at
night. The name in the middle is Gujarati script; everything else is English.

Plain HTML, CSS and JavaScript. No build step, no dependencies, no framework.

---

## 1. Add your background photo

Two ways:

**Drag it onto the page.** Drop an image file anywhere and it becomes the background
immediately, remembered in that browser. A dashed "DROP TO ADD" overlay appears while
you drag.

**Save it as a file** — this is the one that works for everyone who visits:

```
assets/bg.jpg
```

Until you do either, the page falls back to a deep indigo night gradient, so it still
looks finished — just not like your picture. To clear a dropped background, run
`resetBackground()` in the browser console.

> Tip: export around 1920px wide at ~80% JPEG quality so the page loads fast.

## 2. The playlist — full songs, auto-advancing

All 17 tracks from your Spotify playlist are loaded, and they play **full length**,
rolling straight into the next one when a song ends.

Each track carries a YouTube id (what actually plays) alongside its Spotify id. That's
deliberate: Spotify won't stream full tracks to a third-party web player without
Premium *and* a login *per listener*, so a Spotify-only page would give your visitors
30-second previews. YouTube's official embed plays the whole song for anyone, with no
login — so that's the default, and the Spotify ids stay as a fallback.

Every id was verified against YouTube's oEmbed endpoint to confirm the video exists
and allows embedding, and every duration was read from the video itself, so the times
in the queue are the real ones.

**To use your own file instead** — best quality, no ads, works offline — drop it in
`music/` and add one line:

```js
{ title: "Khalasi", artist: "Aditya Gadhvi, Achint", duration: 264,
  src: "music/khalasi.mp3",          // ← add this
  yt: "t7wSjy9Lv-o", sp: "5LSAafg2oH9YPgf3EG17iw", cover: "https://…" },
```

The player takes the first source it can stream: `src` → `yt` → `sp`. You can also
just **drag MP3s onto the page** — they join the queue for that session.

One note on the tracks: *Vithal Vithal Vithala* only exists on Geeta Rabari's own
channel as an extended live version (10:43 rather than the 3:28 studio cut). The queue
shows its real length. Swap the `yt` id if you'd rather have a different recording.

## 3. Make it yours

Everything else lives at the top of `assets/js/config.js`:

| Setting | What it does |
| --- | --- |
| `brand.nameGu` | The big wordmark in the middle — Gujarati script |
| `brand.nameEn` | The small spaced-out Latin line under it |
| `brand.tagline` | The line below that |
| `links` | Top-right pills. Icons: `spotify`, `ytmusic`, `instagram`, `github`, `link` |
| `options.shuffle` | Shuffle the queue on load |
| `options.loop` | Wrap around at the end |
| `options.volume` | Starting volume, `0`–`1` |
| `options.presenceBase` | Roughly what the green counter hovers around |
| `options.clockPeriodLabels` | The MORNING / AFTERNOON / EVENING / NIGHT line |
| `options.accentFromArtwork` | Tint the player with the cover's dominant colour |
| `options.parallax` | Background drifts with the pointer |

Colours are CSS variables at the top of `assets/css/style.css` — `--kesari`,
`--bandhani`, `--patola`, `--gold`, `--night`. Change those and the whole page
re-tints: wordmark gradient, clock ring, play button, seek bar and toran flags all
read from them.

---

## The interface

- **Clock** — a hairline ring that fills once a minute with a diya flame flickering in
  the middle, the time in tabular figures, and the part of the day beneath.
- **Glass chips** — the clock, the counter and the link pills share one material:
  blurred, saturated, with a 1px gradient hairline that catches light along the top
  edge. Same language as the player card, so the page reads as one system.
- **Entrance** — everything settles into place on load, staggered top to bottom.
- **Parallax** — the courtyard drifts gently against the pointer.
- **Player** — album art as a rounded square that lifts and glows while playing, with
  a slow sheen sweep and a four-bar equaliser. Behind the card sits an aura coloured
  from the current artwork; the cover is sampled, near-grey and near-black pixels are
  dropped, and the result is re-saturated so busy artwork doesn't collapse to grey.
  The seek bar and the play button's pulse ring share that accent.
- **Queue** behind the list button, showing every track with its length.

## Running it

YouTube's player checks the page origin, so you need a real server — `file://` won't
play:

```bash
python -m http.server 5173
```

Then open <http://localhost:5173>.

## Keyboard

| Key | |
| --- | --- |
| `Space` / `K` | play / pause |
| `←` `→` | previous / next track |
| `Shift` + `←` `→` | jump back / forward 10s |
| `↑` `↓` | volume |
| `M` | mute |
| `Esc` | close the queue |

The player also wires into the OS media keys and the lock-screen widget via the
Media Session API.

## Publishing

It's static — drop the folder on Netlify, Vercel, GitHub Pages or Cloudflare Pages
as-is. No build command, no output directory.

---

## Notes

- **The green counter is decorative.** It's a local simulation that drifts around
  `presenceBase`; there's no server, so it isn't counting real visitors. Set
  `options.showPresence: false` to hide it.
- **Autoplay.** Browsers block sound until you interact with the page, so the first
  click or keypress anywhere starts playback. Nothing can bypass this — it's a browser
  rule, not a setting.
- **Dropped backgrounds** are stored in `localStorage` as a data URL. Large images can
  exceed the quota — if that happens the background still applies for the session and
  a message tells you to save it as `assets/bg.jpg` instead.
- **Fonts** are Farsan (the Gujarati wordmark), Instrument Serif and Inter from Google
  Fonts. To avoid calling out to Google, download them into `assets/fonts/` and swap
  the `<link>` in `index.html` for an `@font-face` block.
- **Nothing is downloaded or re-hosted.** Track metadata came from Spotify's public
  embed and oEmbed endpoints; audio always plays through YouTube's official embed,
  Spotify's official embed, or a file you own.
- The layout was rebuilt from scratch — none of the original site's code, images, logo
  or audio are included here.
