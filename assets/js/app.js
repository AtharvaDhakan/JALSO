/* ═══════════════════════════════════════════════════════════════
   JALSO — app logic
   ═══════════════════════════════════════════════════════════════ */
(() => {
  "use strict";

  const CFG = window.JALSO || {};
  const OPT = Object.assign({
    shuffle: false, loop: true, volume: .8,
    autoplayOnFirstClick: true, showPresence: true,
    presenceBase: 26, clockPeriodLabels: true, accentFromArtwork: true,
    parallax: true,
  }, CFG.options || {});

  const $ = (id) => document.getElementById(id);

  const el = {
    root:      $("player"),
    heroImage: $("hero-image"),
    artImg:    $("art-img"),
    title:     $("track-title"),
    artist:    $("track-artist"),
    scrub:     $("scrub"),
    via:       $("via"),
    spDock:    $("sp-dock"),
    seek:      $("seek"),
    seekFill:  $("seek-fill"),
    seekThumb: $("seek-thumb"),
    timeNow:   $("time-now"),
    timeTotal: $("time-total"),
    prev:      $("btn-prev"),
    play:      $("btn-play"),
    next:      $("btn-next"),
    mute:      $("btn-mute"),
    volWave:   $("vol-wave"),
    volSlider: $("vol-slider"),
    volFill:   $("vol-fill"),
    queueBtn:  $("btn-queue"),
    queue:     $("queue"),
    queueList: $("queue-list"),
    audio:     $("audio"),
    toast:     $("toast"),
    dropzone:  $("dropzone"),
    links:     $("links"),
  };

  const BG_KEY = "faliyu:bg";

  /* ─────────────────────────────────────────────────────────────
     branding + background
     ───────────────────────────────────────────────────────────── */

  function setBackground(url) {
    // a relative url() inside a custom property resolves against the stylesheet
    // that consumes it, not the page — so make it absolute first
    const abs = /^(data:|blob:)/.test(url) ? url : new URL(url, document.baseURI).href;
    document.documentElement.style.setProperty("--bg-image", `url("${abs}")`);
  }

  (function applyBrand() {
    const b = CFG.brand || {};
    if (b.nameGu)  $("brand-name").textContent = b.nameGu;
    if (b.tagline) $("brand-tagline").textContent = b.tagline;
    if (b.documentTitle) document.title = b.documentTitle;

    const sub = $("brand-sub");
    if (b.nameEn) { sub.textContent = b.nameEn; sub.hidden = false; }
    else sub.hidden = true;

    // a background dropped in earlier wins over the configured one
    const saved = (() => { try { return localStorage.getItem(BG_KEY); } catch (_) { return null; } })();
    setBackground(saved || CFG.background || "assets/bg.jpg");
  })();

  const ICONS = {
    spotify:  "M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.42 1.56-.299.421-1.02.599-1.559.3z",
    ytmusic:  "M12 0C5.376 0 0 5.376 0 12s5.376 12 12 12 12-5.376 12-12S18.624 0 12 0zm0 19.104c-3.924 0-7.104-3.18-7.104-7.104S8.076 4.896 12 4.896s7.104 3.18 7.104 7.104-3.18 7.104-7.104 7.104zm0-13.332c-3.432 0-6.228 2.796-6.228 6.228S8.568 18.228 12 18.228s6.228-2.796 6.228-6.228S15.432 5.772 12 5.772zM9.684 15.54V8.46L15.816 12l-6.132 3.54z",
    instagram:"M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z",
    github:   "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12",
    link:     "M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71",
  };

  (function applyLinks() {
    el.links.innerHTML = (CFG.links || []).map((l) => {
      const stroke = l.icon === "link";
      const path = ICONS[l.icon] || ICONS.link;
      return `<a class="pill" href="${l.url}" target="_blank" rel="noopener noreferrer" aria-label="${l.title || l.label}">
        <svg width="17" height="17" viewBox="0 0 24 24" ${stroke
          ? 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"'
          : 'fill="currentColor"'} aria-hidden="true"><path d="${path}"/></svg>
        <span class="pill__label">${l.label}</span>
        <svg class="pill__arrow" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor"
             stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
      </a>`;
    }).join("");
  })();

  /* ─────────────────────────────────────────────────────────────
     clock
     ───────────────────────────────────────────────────────────── */

  const PERIOD = (h) =>
    h >= 5  && h < 12 ? "morning"   :
    h >= 12 && h < 17 ? "afternoon" :
    h >= 17 && h < 21 ? "evening"   : "night";

  const ARC_LEN = 2 * Math.PI * 17;      // matches r=17 in the markup
  let lastSecond = -1;

  function tickClock() {
    const d = new Date();
    const h24 = d.getHours();
    const s = d.getSeconds();

    $("clock-h").textContent    = String(h24 % 12 || 12);
    $("clock-m").textContent    = String(d.getMinutes()).padStart(2, "0");
    $("clock-mer").textContent  = h24 < 12 ? "am" : "pm";
    $("clock-part").textContent = OPT.clockPeriodLabels ? PERIOD(h24) : " ";

    // the ring fills over a minute; snap back at :00 instead of unwinding
    const arc = $("clock-arc");
    if (arc) {
      if (s < lastSecond) {
        arc.classList.add("is-rewinding");
        arc.style.strokeDashoffset = ARC_LEN;
        void arc.getBoundingClientRect();       // commit before re-enabling the transition
        arc.classList.remove("is-rewinding");
      }
      arc.style.strokeDashoffset = ARC_LEN * (1 - s / 60);
      lastSecond = s;
    }
  }
  tickClock();
  setInterval(tickClock, 1000);

  /* ─────────────────────────────────────────────────────────────
     pointer parallax on the background
     ───────────────────────────────────────────────────────────── */

  if (OPT.parallax && matchMedia("(hover: hover)").matches &&
      !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const bg = document.querySelector(".hero-bg");
    let raf = 0;
    addEventListener("pointermove", (e) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        bg.style.setProperty("--par-x", (0.5 - e.clientX / innerWidth).toFixed(3));
        bg.style.setProperty("--par-y", (0.5 - e.clientY / innerHeight).toFixed(3));
      });
    });
  }

  /* ─────────────────────────────────────────────────────────────
     presence — a local, simulated "who's listening" counter
     ───────────────────────────────────────────────────────────── */

  (function presence() {
    const wrap = document.querySelector(".hud--presence");
    if (!OPT.showPresence) { wrap.style.display = "none"; return; }

    const base = Math.max(1, OPT.presenceBase | 0);
    const drift = () => {
      const now = Date.now();
      const waveMacro = Math.sin(now / 720000) * 0.45 + Math.sin(now / 390000 + 1.7) * 0.35 + Math.sin(now / 210000 + 3.1) * 0.2;
      const macroNorm = (waveMacro + 1) / 2;
      const crowdBase = base * 0.55 + Math.pow(macroNorm, 1.3) * (base * 3.2);
      const waveMedium = Math.sin(now / 52000) * (base * 0.28) + Math.cos(now / 89000 + 1.1) * (base * 0.2);
      const waveShort = Math.sin(now / 16000 + 0.5) * 3.5 + Math.cos(now / 9500 + 2.1) * 2.5;
      const bucket = Math.floor(now / 5000);
      const hash = (Math.sin(bucket * 127.1 + 311.7) * 43758.5453123) % 1;
      const jitter = (Math.abs(hash) - 0.48) * 4.5;
      const n = Math.max(8, Math.round(crowdBase + waveMedium + waveShort + jitter));
      $("presence-count").textContent = n;
    };
    drift();
    setInterval(drift, 4800);
  })();

  /* ─────────────────────────────────────────────────────────────
     playlist
     ───────────────────────────────────────────────────────────── */

  const ytId = (v) => {
    if (!v) return null;
    if (!/[/?]/.test(v)) return v.trim();                        // already an id
    const m = v.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/);
    return m ? m[1] : null;
  };

  const DEFAULT_COVER = "assets/cover-default.svg";

  function normalise(t, i) {
    const id = t.yt ? ytId(t.yt) : null;
    const sp = t.sp ? String(t.sp).split(/[:/]/).pop().split("?")[0] : null;
    // first source we can actually stream wins
    const kind = t.src ? "audio" : id ? "yt" : sp ? "spotify" : null;
    return {
      id: `t${i}`,
      title:  t.title  || "Untitled",
      artist: t.artist || "Unknown artist",
      src:    t.src || null,
      yt:     id,
      sp,
      duration: t.duration || 0,
      cover:  t.cover || (id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : DEFAULT_COVER),
      kind,
    };
  }

  const state = {
    queue: (CFG.tracks || []).map(normalise).filter((t) => t.kind),
    index: 0,
    playing: false,
    volume: Math.min(1, Math.max(0, OPT.volume)),
    lastVolume: Math.min(1, Math.max(0, OPT.volume)) || .8,
    dragging: false,
    started: false,
  };

  if (OPT.shuffle && state.queue.length > 1) {
    for (let i = state.queue.length - 1; i > 0; i--) {
      const j = (Math.random() * (i + 1)) | 0;
      [state.queue[i], state.queue[j]] = [state.queue[j], state.queue[i]];
    }
  }

  const current = () => state.queue[state.index] || null;

  /* ─────────────────────────────────────────────────────────────
     engines: <audio> and the YouTube iframe
     ───────────────────────────────────────────────────────────── */

  let yt = null, ytReady = false, ytPending = null;
  let activeEngine = "audio";

  function loadYTApi() {
    if (window.YT && window.YT.Player) { onYTApi(); return; }
    if (document.getElementById("yt-api")) return;
    const s = document.createElement("script");
    s.id = "yt-api";
    s.src = "https://www.youtube.com/iframe_api";
    document.head.appendChild(s);
  }

  window.onYouTubeIframeAPIReady = onYTApi;

  function onYTApi() {
    if (yt) return;
    yt = new YT.Player("yt-frame", {
      height: "180", width: "320",
      playerVars: { controls: 0, disablekb: 1, playsinline: 1, rel: 0, modestbranding: 1, enablejsapi: 1 },
      events: {
        onReady: () => {
          ytReady = true;
          yt.setVolume(state.volume * 100);
          if (ytPending) { const p = ytPending; ytPending = null; ytPlay(p.id, p.autoplay); }
        },
        onStateChange: (e) => {
          if (activeEngine !== "yt") return;
          if (e.data === YT.PlayerState.PLAYING) setPlaying(true);
          if (e.data === YT.PlayerState.PAUSED)  setPlaying(false);
          if (e.data === YT.PlayerState.ENDED)   next(true);
        },
        onError: () => {
          if (activeEngine !== "yt") return;
          toast("Can't play that one here — skipping");
          next(true);
        },
      },
    });
  }

  function ytPlay(id, autoplay) {
    if (!ytReady) { ytPending = { id, autoplay }; loadYTApi(); return; }
    if (autoplay) yt.loadVideoById(id); else yt.cueVideoById(id);
  }

  /* ── Spotify ────────────────────────────────────────────────────
     Spotify will not stream full tracks into a third-party player
     without Premium + OAuth, so these run through Spotify's own
     official embed. The embed has to stay visible — that's both a
     platform requirement and the only way it reliably plays — so it
     docks under the card and takes over the transport for the track. */

  let sp = null, spReady = false, spPending = null;

  window.onSpotifyIframeApiReady = (API) => {
    API.createController(
      $("sp-frame"),
      { uri: "spotify:track:" + (state.queue.find((t) => t.sp) || {}).sp, width: "100%", height: 80 },
      (ctrl) => {
        sp = ctrl;
        spReady = true;
        ctrl.addListener("playback_update", (e) => {
          if (activeEngine !== "spotify" || !e || !e.data) return;
          spState.position = e.data.position || 0;
          spState.duration = e.data.duration || 0;
          setPlaying(!e.data.isPaused);
          // no "ended" event exists — infer it from the playhead
          if (e.data.isPaused && spState.duration > 0 &&
              spState.position >= spState.duration - 1200 && !spState.advancing) {
            spState.advancing = true;
            setTimeout(() => { spState.advancing = false; next(true); }, 300);
          }
        });
        if (spPending) { const p = spPending; spPending = null; spLoad(p.sp, p.autoplay); }
      }
    );
  };

  const spState = { position: 0, duration: 0, advancing: false };

  function spLoad(id, autoplay) {
    if (!spReady) { spPending = { sp: id, autoplay }; return; }
    spState.position = 0; spState.duration = 0;
    sp.loadUri("spotify:track:" + id);
    if (autoplay) setTimeout(() => { try { sp.play(); } catch (_) {} }, 350);
  }

  /* ── unified transport across the three engines ─────────────── */

  const engine = {
    load(track, autoplay) {
      activeEngine = track.kind;
      const isSp = track.kind === "spotify";
      el.root.classList.toggle("is-spotify", isSp);
      el.spDock.hidden = !isSp;
      el.via.hidden = !isSp;

      if (track.kind === "audio") {
        if (yt && ytReady) { try { yt.stopVideo(); } catch (_) {} }
        el.audio.src = track.src;
        el.audio.volume = state.volume;
        el.audio.load();
        if (autoplay) el.audio.play().catch(() => setPlaying(false));
      } else if (track.kind === "yt") {
        el.audio.pause();
        el.audio.removeAttribute("src");
        ytPlay(track.yt, autoplay);
      } else {
        el.audio.pause();
        el.audio.removeAttribute("src");
        if (yt && ytReady) { try { yt.stopVideo(); } catch (_) {} }
        spLoad(track.sp, autoplay);
      }
    },
    play() {
      if (activeEngine === "audio")  return el.audio.play().catch(() => setPlaying(false));
      if (activeEngine === "yt")     return ytReady && yt.playVideo();
      if (spReady) { try { sp.play(); } catch (_) {} }
    },
    pause() {
      if (activeEngine === "audio")      el.audio.pause();
      else if (activeEngine === "yt") { if (ytReady) yt.pauseVideo(); }
      else if (spReady) { try { sp.pause(); } catch (_) {} }
    },
    time() {
      if (activeEngine === "audio") return el.audio.currentTime || 0;
      if (activeEngine === "yt")    return ytReady ? yt.getCurrentTime() || 0 : 0;
      return spState.position / 1000;
    },
    duration() {
      if (activeEngine === "audio") return el.audio.duration || 0;
      if (activeEngine === "yt")    return ytReady ? yt.getDuration() || 0 : 0;
      return spState.duration / 1000;
    },
    seek(sec) {
      if (activeEngine === "audio")      el.audio.currentTime = sec;
      else if (activeEngine === "yt") { if (ytReady) yt.seekTo(sec, true); }
      else if (spReady) { try { sp.seek(sec); } catch (_) {} }
    },
    // Spotify's embed keeps its own volume — the slider only drives the other two
    volume(v) { el.audio.volume = v; if (ytReady) yt.setVolume(v * 100); },
  };

  el.audio.addEventListener("play",  () => setPlaying(true));
  el.audio.addEventListener("pause", () => setPlaying(false));
  el.audio.addEventListener("ended", () => next(true));
  el.audio.addEventListener("error", () => {
    if (activeEngine !== "audio" || !el.audio.getAttribute("src")) return;
    toast("File not found — skipping");
    next(true);
  });

  /* ─────────────────────────────────────────────────────────────
     accent colour lifted from the artwork
     ───────────────────────────────────────────────────────────── */

  function applyAccent(src) {
    if (!OPT.accentFromArtwork) return;
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      try {
        const c = document.createElement("canvas");
        c.width = c.height = 12;
        const ctx = c.getContext("2d", { willReadFrequently: true });
        ctx.drawImage(img, 0, 0, 12, 12);
        const d = ctx.getImageData(0, 0, 12, 12).data;

        let r = 0, g = 0, b = 0, n = 0;
        for (let i = 0; i < d.length; i += 4) {
          const max = Math.max(d[i], d[i + 1], d[i + 2]);
          const min = Math.min(d[i], d[i + 1], d[i + 2]);
          if (max < 34 || (max - min) < 18) continue;   // skip near-black and near-grey
          r += d[i]; g += d[i + 1]; b += d[i + 2]; n++;
        }
        if (!n) return;
        r = r / n / 255; g = g / n / 255; b = b / n / 255;

        // averaging washes colour out, so re-saturate and pin the lightness —
        // otherwise busy artwork always lands on the same muddy grey
        const max = Math.max(r, g, b), min = Math.min(r, g, b);
        const l = (max + min) / 2;
        let h = 0, s = 0;
        if (max !== min) {
          const d = max - min;
          s = l > .5 ? d / (2 - max - min) : d / (max + min);
          h = max === r ? (g - b) / d + (g < b ? 6 : 0)
            : max === g ? (b - r) / d + 2
            :             (r - g) / d + 4;
          h *= 60;
        }
        s = Math.max(s, .55);
        el.root.style.setProperty("--accent",   `hsl(${h.toFixed(0)} ${(s * 100).toFixed(0)}% 66%)`);
        el.root.style.setProperty("--accent-2", `hsl(${h.toFixed(0)} ${(s * 100).toFixed(0)}% 46%)`);
      } catch (_) { /* tainted canvas — keep the default saffron */ }
    };
    img.src = src;
  }

  /* ─────────────────────────────────────────────────────────────
     transport
     ───────────────────────────────────────────────────────────── */

  const fmt = (s) => {
    if (!isFinite(s) || s < 0) s = 0;
    const m = Math.floor(s / 60);
    return `${m}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
  };

  function setPlaying(on) {
    state.playing = on;
    el.root.classList.toggle("is-playing", on);
    el.play.setAttribute("aria-pressed", String(on));
    el.play.setAttribute("aria-label", on ? "Pause" : "Play");
    if ("mediaSession" in navigator) navigator.mediaSession.playbackState = on ? "playing" : "paused";
  }

  function renderTrack() {
    const t = current();
    const empty = !t;

    el.play.disabled = empty;
    el.prev.disabled = empty;
    el.next.disabled = empty;

    if (empty) {
      el.title.textContent  = "Nothing queued yet";
      el.artist.textContent = "Drop an MP3 anywhere, or add tracks in config.js";
      el.artImg.src = DEFAULT_COVER;
      el.root.classList.remove("is-spotify");
      el.spDock.hidden = true;
      el.via.hidden = true;
      el.timeNow.textContent = el.timeTotal.textContent = "0:00";
      setProgress(0);
      renderQueue();
      return;
    }

    el.title.textContent  = t.title;
    el.title.title        = t.title;
    el.artist.textContent = t.artist;
    el.artImg.src = t.cover;
    el.artImg.alt = `${t.title} — artwork`;
    el.artImg.onerror = () => { el.artImg.onerror = null; el.artImg.src = DEFAULT_COVER; };
    applyAccent(t.cover);

    if ("mediaSession" in navigator) {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: t.title, artist: t.artist, album: (CFG.brand && CFG.brand.name) || "Faliyu",
        artwork: [{ src: t.cover, sizes: "512x512" }],
      });
    }
    renderQueue();
  }

  function load(i, autoplay) {
    if (!state.queue.length) return;
    state.index = (i + state.queue.length) % state.queue.length;
    renderTrack();
    setProgress(0);
    engine.load(current(), autoplay);
  }

  function toggle() {
    if (!current()) return;
    if (!state.started) { state.started = true; load(state.index, true); return; }
    state.playing ? engine.pause() : engine.play();
  }

  function next(auto) {
    if (!state.queue.length) return;
    const last = state.index === state.queue.length - 1;
    if (last && !OPT.loop && auto) { engine.pause(); return; }
    state.started = true;
    load(state.index + 1, true);
  }

  function prev() {
    if (!state.queue.length) return;
    if (engine.time() > 3) { engine.seek(0); return; }   // restart first, like every player ever
    state.started = true;
    load(state.index - 1, true);
  }

  el.play.addEventListener("click", toggle);
  el.next.addEventListener("click", () => next(false));
  el.prev.addEventListener("click", prev);

  /* ─────────────────────────────────────────────────────────────
     seek bar
     ───────────────────────────────────────────────────────────── */

  function setProgress(pct) {
    pct = Math.min(100, Math.max(0, pct));
    el.seekFill.style.width = pct + "%";
    el.seekThumb.style.left = pct + "%";
    el.seek.setAttribute("aria-valuenow", Math.round(pct));
  }

  const ratioIn = (node, e) => {
    const r = node.getBoundingClientRect();
    if (!r.width) return 0;                     // collapsed track — don't divide by zero
    return Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
  };

  el.seek.addEventListener("pointerdown", (e) => {
    if (!current()) return;
    state.dragging = true;
    el.seek.classList.add("is-dragging");
    el.seek.setPointerCapture(e.pointerId);
    setProgress(ratioIn(el.seek, e) * 100);
  });

  el.seek.addEventListener("pointermove", (e) => {
    if (!state.dragging) return;
    const f = ratioIn(el.seek, e);
    setProgress(f * 100);
    el.timeNow.textContent = fmt(f * engine.duration());
  });

  el.seek.addEventListener("pointerup", (e) => {
    if (!state.dragging) return;
    state.dragging = false;
    el.seek.classList.remove("is-dragging");
    const d = engine.duration();
    if (d) engine.seek(ratioIn(el.seek, e) * d);
  });

  el.seek.addEventListener("pointercancel", () => {
    state.dragging = false;
    el.seek.classList.remove("is-dragging");
  });

  el.seek.addEventListener("keydown", (e) => {
    const d = engine.duration();
    if (!d) return;
    if (e.key === "ArrowRight") { engine.seek(Math.min(d, engine.time() + 5)); e.preventDefault(); }
    if (e.key === "ArrowLeft")  { engine.seek(Math.max(0, engine.time() - 5)); e.preventDefault(); }
  });

  /* progress loop */
  (function loop() {
    if (!state.dragging) {
      const d = engine.duration();
      const t = engine.time();
      el.timeNow.textContent   = fmt(t);
      el.timeTotal.textContent = fmt(d);
      setProgress(d ? (t / d) * 100 : 0);
    }
    setTimeout(loop, 250);
  })();

  /* ─────────────────────────────────────────────────────────────
     volume
     ───────────────────────────────────────────────────────────── */

  function setVolume(v, quiet) {
    state.volume = Math.min(1, Math.max(0, v));
    if (state.volume > 0) state.lastVolume = state.volume;
    engine.volume(state.volume);
    el.volFill.style.width = state.volume * 100 + "%";
    el.volSlider.setAttribute("aria-valuenow", Math.round(state.volume * 100));
    el.mute.setAttribute("aria-label", state.volume === 0 ? "Unmute" : "Mute");
    el.volWave.style.opacity = state.volume === 0 ? "0" : state.volume < .5 ? ".55" : "1";
    if (!quiet) toast(`Volume ${Math.round(state.volume * 100)}%`, 1100);
  }

  el.mute.addEventListener("click", () => setVolume(state.volume > 0 ? 0 : state.lastVolume));

  let volDragging = false;
  el.volSlider.addEventListener("pointerdown", (e) => {
    volDragging = true;
    el.volSlider.classList.add("is-dragging");
    el.volSlider.setPointerCapture(e.pointerId);
    setVolume(ratioIn(el.volSlider, e), true);
  });
  el.volSlider.addEventListener("pointermove", (e) => {
    if (volDragging) setVolume(ratioIn(el.volSlider, e), true);
  });
  const endVolDrag = () => { volDragging = false; el.volSlider.classList.remove("is-dragging"); };
  el.volSlider.addEventListener("pointerup", endVolDrag);
  el.volSlider.addEventListener("pointercancel", endVolDrag);
  el.volSlider.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight" || e.key === "ArrowUp")   { setVolume(state.volume + .05, true); e.preventDefault(); }
    if (e.key === "ArrowLeft"  || e.key === "ArrowDown") { setVolume(state.volume - .05, true); e.preventDefault(); }
  });

  /* ─────────────────────────────────────────────────────────────
     queue popover
     ───────────────────────────────────────────────────────────── */

  const escapeHtml = (s) => String(s).replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function renderQueue() {
    if (!state.queue.length) {
      el.queueList.innerHTML = `<li class="queue__item" style="cursor:default;opacity:.55">
        <span class="queue__name">Queue is empty — drop an MP3 anywhere on the page</span></li>`;
      return;
    }
    el.queueList.innerHTML = state.queue.map((t, i) => `
      <li>
        <button type="button" class="queue__item" data-i="${i}" aria-current="${i === state.index}">
          <span class="queue__num">${i + 1}</span>
          <span class="queue__name">${escapeHtml(t.title)} <span class="queue__by">· ${escapeHtml(t.artist)}</span></span>
          <span class="queue__len">${t.duration ? fmt(t.duration) : ""}</span>
        </button>
      </li>`).join("");
  }

  el.queueList.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-i]");
    if (!btn) return;
    state.started = true;
    load(+btn.dataset.i, true);
    closeQueue();
  });

  function openQueue()  { el.queue.hidden = false; el.queueBtn.setAttribute("aria-expanded", "true");  renderQueue(); }
  function closeQueue() { el.queue.hidden = true;  el.queueBtn.setAttribute("aria-expanded", "false"); }

  el.queueBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    el.queue.hidden ? openQueue() : closeQueue();
  });
  document.addEventListener("click", (e) => {
    if (el.queue.hidden) return;
    if (!el.queue.contains(e.target) && !el.queueBtn.contains(e.target)) closeQueue();
  });

  /* ─────────────────────────────────────────────────────────────
     toast
     ───────────────────────────────────────────────────────────── */

  let toastTimer;
  function toast(msg, ms = 2600) {
    el.toast.textContent = msg;
    el.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.toast.hidden = true; }, ms);
  }

  /* ─────────────────────────────────────────────────────────────
     keyboard
     ───────────────────────────────────────────────────────────── */

  document.addEventListener("keydown", (e) => {
    const t = e.target;
    if (t instanceof Element && t.matches("input, textarea, [contenteditable]")) return;
    if (t === el.seek || t === el.volSlider) return;   // those handle their own arrows

    switch (e.key) {
      case " ": case "k":  e.preventDefault(); toggle(); break;
      case "ArrowRight":   e.shiftKey ? engine.seek(engine.time() + 10) : next(false); break;
      case "ArrowLeft":    e.shiftKey ? engine.seek(Math.max(0, engine.time() - 10)) : prev(); break;
      case "ArrowUp":      e.preventDefault(); setVolume(state.volume + .05); break;
      case "ArrowDown":    e.preventDefault(); setVolume(state.volume - .05); break;
      case "m":            setVolume(state.volume > 0 ? 0 : state.lastVolume); break;
      case "Escape":       closeQueue(); break;
    }
  });

  if ("mediaSession" in navigator) {
    navigator.mediaSession.setActionHandler("play",  toggle);
    navigator.mediaSession.setActionHandler("pause", toggle);
    navigator.mediaSession.setActionHandler("nexttrack",     () => next(false));
    navigator.mediaSession.setActionHandler("previoustrack", prev);
  }

  /* ─────────────────────────────────────────────────────────────
     drag & drop — audio joins the queue, an image becomes the wallpaper
     ───────────────────────────────────────────────────────────── */

  const AUDIO_RE = /\.(mp3|m4a|aac|wav|ogg|opus|flac|webm)$/i;
  const IMAGE_RE = /\.(jpe?g|png|webp|avif|gif)$/i;

  let dragDepth = 0;
  document.addEventListener("dragenter", (e) => {
    e.preventDefault();
    if (++dragDepth === 1) el.dropzone.classList.add("is-active");
  });
  document.addEventListener("dragover", (e) => { e.preventDefault(); e.dataTransfer.dropEffect = "copy"; });
  document.addEventListener("dragleave", () => { if (--dragDepth <= 0) { dragDepth = 0; el.dropzone.classList.remove("is-active"); } });

  document.addEventListener("drop", (e) => {
    e.preventDefault();
    dragDepth = 0;
    el.dropzone.classList.remove("is-active");

    const all = [...(e.dataTransfer.files || [])];
    // some systems hand over an empty MIME type, so fall back to the extension
    const audio  = all.filter((f) => f.type.startsWith("audio/") || AUDIO_RE.test(f.name));
    const images = all.filter((f) => f.type.startsWith("image/") || IMAGE_RE.test(f.name));

    if (images.length) useAsBackground(images[0]);
    if (audio.length)  addTracks(audio);
    if (!images.length && !audio.length) toast("That file type isn't supported");
  });

  function addTracks(files) {
    const wasEmpty = !state.queue.length;
    files.forEach((f, n) => {
      const name = f.name.replace(/\.[^.]+$/, "");
      const parts = name.split(/\s+-\s+/);
      state.queue.push({
        id: `drop${Date.now()}${n}`,
        title:  parts.length > 1 ? parts.slice(1).join(" - ") : name,
        artist: parts.length > 1 ? parts[0] : "Your file",
        src: URL.createObjectURL(f),
        yt: null,
        sp: null,
        duration: 0,
        cover: DEFAULT_COVER,
        kind: "audio",
      });
    });
    toast(`Added ${files.length} track${files.length > 1 ? "s" : ""}`);
    renderQueue();
    if (wasEmpty) { state.started = true; load(0, true); } else renderTrack();
  }

  function useAsBackground(file) {
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result;
      setBackground(dataUrl);
      try {
        localStorage.setItem(BG_KEY, dataUrl);
        toast("Background set — saved in this browser");
      } catch (_) {
        // too big for localStorage; it still applies for this session
        toast("Background set for this session — save it as assets/bg.jpg to keep it", 4200);
      }
    };
    reader.readAsDataURL(file);
  }

  // let people undo a dropped background
  window.resetBackground = () => {
    try { localStorage.removeItem(BG_KEY); } catch (_) {}
    setBackground(CFG.background || "assets/bg.jpg");
    toast("Background reset");
  };

  /* ─────────────────────────────────────────────────────────────
     boot
     ───────────────────────────────────────────────────────────── */

  renderTrack();
  setVolume(state.volume, true);

  if (state.queue.length) {
    load(0, false);          // cue the first track, don't autoplay
    if (state.queue.some((t) => t.kind === "yt")) loadYTApi();
    if (state.queue.some((t) => t.kind === "spotify")) {
      el.via.textContent = "Playing via Spotify — use the bar below";
    }

    if (OPT.autoplayOnFirstClick) {
      const kick = () => {
        document.removeEventListener("pointerdown", kick);
        document.removeEventListener("keydown", kick);
        if (!state.playing && !state.started) { state.started = true; engine.play(); }
      };
      document.addEventListener("pointerdown", kick);
      document.addEventListener("keydown", kick);
    }
  }
})();
