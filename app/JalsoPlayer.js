"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { brand, initialTracks, links } from "./data";

const DEFAULT_COVER = "/assets/cover-default.svg";
const DEFAULT_BACKGROUND = "/assets/assetsbg.jpg";
const BACKGROUND_KEY = "jalso-background-v2";
const ARC_LENGTH = 2 * Math.PI * 17;

let youtubeApiPromise;

function getYouTubeApi() {
  if (typeof window === "undefined") return Promise.reject(new Error("Browser unavailable"));
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (youtubeApiPromise) return youtubeApiPromise;

  youtubeApiPromise = new Promise((resolve, reject) => {
    const previousReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      previousReady?.();
      resolve(window.YT);
    };

    let script = document.querySelector('script[src="https://www.youtube.com/iframe_api"]');
    if (!script) {
      script = document.createElement("script");
      script.src = "https://www.youtube.com/iframe_api";
      script.async = true;
      script.onerror = () => reject(new Error("YouTube player failed to load"));
      document.head.appendChild(script);
    }
  });

  return youtubeApiPromise;
}

function formatTime(value) {
  const seconds = Number.isFinite(value) && value > 0 ? value : 0;
  return `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;
}

function periodForHour(hour) {
  if (hour >= 5 && hour < 12) return "morning";
  if (hour >= 12 && hour < 17) return "afternoon";
  if (hour >= 17 && hour < 21) return "evening";
  return "night";
}

function ExternalIcon({ name }) {
  const paths = {
    spotify: "M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.42 1.56-.299.421-1.02.599-1.559.3z",
    youtube: "M12 0C5.376 0 0 5.376 0 12s5.376 12 12 12 12-5.376 12-12S18.624 0 12 0zm0 19.104c-3.924 0-7.104-3.18-7.104-7.104S8.076 4.896 12 4.896s7.104 3.18 7.104 7.104-3.18 7.104-7.104 7.104zm0-13.332c-3.432 0-6.228 2.796-6.228 6.228S8.568 18.228 12 18.228s6.228-2.796 6.228-6.228S15.432 5.772 12 5.772zM9.684 15.54V8.46L15.816 12l-6.132 3.54z",
  };

  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d={paths[name] || paths.youtube} />
    </svg>
  );
}

function DandiyaClock({ clock }) {
  const dashOffset = ARC_LENGTH * (1 - clock.second / 60);

  return (
    <div className="chip clock">
      <div className="clock__dial">
        <svg className="clock__ring" viewBox="0 0 40 40" aria-hidden="true">
          <circle className="clock__track" cx="20" cy="20" r="17" />
          <circle className="clock__arc" cx="20" cy="20" r="17" style={{ strokeDashoffset: dashOffset }} />
        </svg>
        <svg className="dandiya" viewBox="0 0 48 48" aria-hidden="true">
          <ellipse className="dandiya__floor" cx="24" cy="35.4" rx="13" ry="1.6" />
          <g className="dandiya__her">
            <path className="dandiya__skirt" d="M12.4 21.4h4.2L19.4 34H9.6Z" />
            <circle className="dandiya__skin" cx="14.5" cy="17.6" r="3" />
            <circle className="dandiya__hair" cx="11.9" cy="16.3" r="1.7" />
            <g className="dandiya__arm dandiya__arm--l">
              <path className="dandiya__limb" d="M16.4 22.6 20.6 20.3" />
              <path className="dandiya__stick" d="M20.6 20.3 24.4 18.2" />
            </g>
          </g>
          <g className="dandiya__him">
            <path className="dandiya__kediyu" d="M31.4 21.4h4.2L38.4 30.6H28.6Z" />
            <path className="dandiya__limb" d="M32.6 30.6 32.2 34M35.4 30.6 35.8 34" />
            <circle className="dandiya__skin" cx="33.5" cy="17.6" r="3" />
            <path className="dandiya__hair" d="M30.4 16.4a3.4 3.4 0 0 1 6.4 0Z" />
            <g className="dandiya__arm dandiya__arm--r">
              <path className="dandiya__limb" d="M31.6 22.6 27.4 20.3" />
              <path className="dandiya__stick" d="M27.4 20.3 23.6 18.2" />
            </g>
          </g>
          <g className="dandiya__spark">
            <path d="M24 14.6v-2.6M24 24.2v2.6M19.6 19.4h-2.6M28.4 19.4h2.6" />
          </g>
        </svg>
      </div>
      <div className="clock__body">
        <div className="clock__time">
          <span>{clock.hour}</span><span className="clock__colon">:</span><span>{clock.minute}</span>
          <span className="clock__mer">{clock.meridiem}</span>
        </div>
        <div className="clock__part">{clock.period}</div>
      </div>
    </div>
  );
}

export default function JalsoPlayer() {
  const [tracks, setTracks] = useState(initialTracks);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(initialTracks[0].duration);
  const [volume, setVolumeState] = useState(0.8);
  const [lastVolume, setLastVolume] = useState(0.8);
  const [queueOpen, setQueueOpen] = useState(false);
  const [dropActive, setDropActive] = useState(false);
  const [backgroundUrl, setBackgroundUrl] = useState(DEFAULT_BACKGROUND);
  const [presence, setPresence] = useState(null);
  const [toast, setToast] = useState("");
  const [clock, setClock] = useState({ hour: "--", minute: "--", meridiem: "", period: "", second: 0 });

  const audioRef = useRef(null);
  const backgroundRef = useRef(null);
  const youtubeHostRef = useRef(null);
  const youtubePlayerRef = useRef(null);
  const youtubeReadyRef = useRef(false);
  const pendingAutoplayRef = useRef(false);
  const currentIndexRef = useRef(0);
  const tracksRef = useRef(tracks);
  const playingRef = useRef(false);
  const presenceSessionRef = useRef(null);
  const volumeRef = useRef(0.8);
  const dragDepthRef = useRef(0);
  const toastTimerRef = useRef(null);
  const objectUrlsRef = useRef([]);

  const currentTrack = tracks[currentIndex];
  const trackKind = currentTrack?.src ? "audio" : currentTrack?.yt ? "youtube" : currentTrack?.sp ? "spotify" : "none";
  const progress = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  useEffect(() => { tracksRef.current = tracks; }, [tracks]);
  useEffect(() => { currentIndexRef.current = currentIndex; }, [currentIndex]);
  useEffect(() => { volumeRef.current = volume; }, [volume]);

  const showToast = useCallback((message) => {
    setToast(message);
    window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(""), 2600);
  }, []);

  const getPresenceSessionId = useCallback(() => {
    if (!presenceSessionRef.current) {
      presenceSessionRef.current = globalThis.crypto?.randomUUID?.()
        || `listener-${Date.now()}-${Math.random().toString(36).slice(2)}`;
    }
    return presenceSessionRef.current;
  }, []);

  const syncPresence = useCallback(async (action = "count") => {
    try {
      const options = action === "count"
        ? { cache: "no-store" }
        : {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ sessionId: getPresenceSessionId(), action }),
            cache: "no-store",
            keepalive: action === "leave",
          };
      const request = await fetch("/api/presence", options);
      if (!request.ok) return;
      const data = await request.json();
      if (Number.isFinite(data.count)) setPresence(data.count);
    } catch {
      // Keep the last confirmed count when the listener briefly goes offline.
    }
  }, [getPresenceSessionId]);

  const setPlayingState = useCallback((value) => {
    playingRef.current = value;
    setIsPlaying(value);
    if ("mediaSession" in navigator) {
      navigator.mediaSession.playbackState = value ? "playing" : "paused";
    }
  }, []);

  const pauseEngines = useCallback(() => {
    audioRef.current?.pause();
    if (youtubeReadyRef.current) youtubePlayerRef.current?.pauseVideo?.();
    setPlayingState(false);
  }, [setPlayingState]);

  const playCurrent = useCallback(() => {
    const track = tracksRef.current[currentIndexRef.current];
    if (!track) return;

    if (track.src && audioRef.current) {
      audioRef.current.play().catch(() => showToast("Tap play again to start audio"));
      return;
    }

    if (track.yt) {
      if (youtubeReadyRef.current) youtubePlayerRef.current?.playVideo?.();
      else {
        pendingAutoplayRef.current = true;
        showToast("Preparing the player…");
      }
      return;
    }

    showToast("Use the Spotify player below to start this track");
  }, [showToast]);

  const togglePlayback = useCallback(() => {
    if (playingRef.current) pauseEngines();
    else playCurrent();
  }, [pauseEngines, playCurrent]);

  const loadIndex = useCallback((index, autoplay = true) => {
    const queue = tracksRef.current;
    if (!queue.length) return;
    const nextIndex = (index + queue.length) % queue.length;
    pendingAutoplayRef.current = autoplay;
    if (nextIndex === currentIndexRef.current) {
      if (autoplay) playCurrent();
      return;
    }
    currentIndexRef.current = nextIndex;
    setCurrentIndex(nextIndex);
  }, [playCurrent]);

  const nextTrack = useCallback(() => {
    loadIndex(currentIndexRef.current + 1, true);
  }, [loadIndex]);

  const previousTrack = useCallback(() => {
    const time = audioRef.current && tracksRef.current[currentIndexRef.current]?.src
      ? audioRef.current.currentTime
      : youtubePlayerRef.current?.getCurrentTime?.() || 0;
    if (time > 3) {
      if (tracksRef.current[currentIndexRef.current]?.src && audioRef.current) audioRef.current.currentTime = 0;
      else youtubePlayerRef.current?.seekTo?.(0, true);
      setCurrentTime(0);
      return;
    }
    loadIndex(currentIndexRef.current - 1, true);
  }, [loadIndex]);

  const setVolume = useCallback((nextVolume) => {
    const value = Math.max(0, Math.min(1, nextVolume));
    volumeRef.current = value;
    setVolumeState(value);
    if (value > 0) setLastVolume(value);
    if (audioRef.current) audioRef.current.volume = value;
    if (youtubeReadyRef.current) youtubePlayerRef.current?.setVolume?.(value * 100);
  }, []);

  const seekTo = useCallback((percentage) => {
    const nextTime = (Math.max(0, Math.min(100, percentage)) / 100) * duration;
    setCurrentTime(nextTime);
    if (trackKind === "audio" && audioRef.current) audioRef.current.currentTime = nextTime;
    if (trackKind === "youtube") youtubePlayerRef.current?.seekTo?.(nextTime, true);
  }, [duration, trackKind]);

  useEffect(() => {
    const savedBackground = window.localStorage.getItem(BACKGROUND_KEY);
    if (savedBackground) setBackgroundUrl(savedBackground);

    const tick = () => {
      const now = new Date();
      const hour24 = now.getHours();
      const hour12 = hour24 % 12 || 12;
      setClock({
        hour: String(hour12).padStart(2, "0"),
        minute: String(now.getMinutes()).padStart(2, "0"),
        meridiem: hour24 >= 12 ? "PM" : "AM",
        period: periodForHour(hour24),
        second: now.getSeconds(),
      });
    };
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    syncPresence("count");
    const timer = window.setInterval(() => syncPresence("count"), 10_000);
    return () => window.clearInterval(timer);
  }, [syncPresence]);

  useEffect(() => {
    if (!isPlaying) return undefined;
    syncPresence("heartbeat");
    const timer = window.setInterval(() => syncPresence("heartbeat"), 12_000);
    return () => {
      window.clearInterval(timer);
      syncPresence("leave");
    };
  }, [isPlaying, syncPresence]);

  useEffect(() => {
    const leaveOnClose = () => {
      if (!playingRef.current) return;
      const payload = new Blob([
        JSON.stringify({ sessionId: getPresenceSessionId(), action: "leave" }),
      ], { type: "application/json" });
      navigator.sendBeacon?.("/api/presence", payload);
    };
    window.addEventListener("pagehide", leaveOnClose);
    return () => window.removeEventListener("pagehide", leaveOnClose);
  }, [getPresenceSessionId]);

  useEffect(() => {
    let cancelled = false;
    getYouTubeApi()
      .then((YT) => {
        if (cancelled || !youtubeHostRef.current) return;
        youtubePlayerRef.current = new YT.Player(youtubeHostRef.current, {
          width: "200",
          height: "200",
          playerVars: { autoplay: 0, controls: 0, disablekb: 1, playsinline: 1, rel: 0 },
          events: {
            onReady: (event) => {
              youtubeReadyRef.current = true;
              event.target.setVolume(volumeRef.current * 100);
              const track = tracksRef.current[currentIndexRef.current];
              if (!track?.yt) return;
              if (pendingAutoplayRef.current) event.target.loadVideoById(track.yt);
              else event.target.cueVideoById(track.yt);
              pendingAutoplayRef.current = false;
            },
            onStateChange: (event) => {
              if (event.data === 1) setPlayingState(true);
              if (event.data === 2 || event.data === 0) setPlayingState(false);
              if (event.data === 0) nextTrack();
            },
            onError: () => showToast("This track could not be played. Try the next one."),
          },
        });
      })
      .catch(() => showToast("The music player could not connect"));

    return () => {
      cancelled = true;
      youtubePlayerRef.current?.destroy?.();
      youtubePlayerRef.current = null;
      youtubeReadyRef.current = false;
    };
  }, [nextTrack, setPlayingState, showToast]);

  useEffect(() => {
    const track = tracks[currentIndex];
    if (!track) return;

    audioRef.current?.pause();
    if (youtubeReadyRef.current) youtubePlayerRef.current?.stopVideo?.();
    setPlayingState(false);
    setCurrentTime(0);
    setDuration(track.duration || 0);

    if (track.src && audioRef.current) {
      audioRef.current.src = track.src;
      audioRef.current.load();
      audioRef.current.volume = volumeRef.current;
      if (pendingAutoplayRef.current) audioRef.current.play().catch(() => showToast("Tap play to start audio"));
    } else if (track.yt && youtubeReadyRef.current) {
      if (pendingAutoplayRef.current) youtubePlayerRef.current.loadVideoById(track.yt);
      else youtubePlayerRef.current.cueVideoById(track.yt);
    }
    pendingAutoplayRef.current = false;

    if ("mediaSession" in navigator) {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: track.title,
        artist: track.artist,
        album: brand.nameEn,
        artwork: [{ src: track.cover || DEFAULT_COVER }],
      });
    }
  }, [currentIndex, setPlayingState, showToast, tracks]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      if (!youtubeReadyRef.current || tracksRef.current[currentIndexRef.current]?.src) return;
      const player = youtubePlayerRef.current;
      const nextDuration = Number(player?.getDuration?.()) || tracksRef.current[currentIndexRef.current]?.duration || 0;
      const nextTime = Number(player?.getCurrentTime?.()) || 0;
      setDuration(nextDuration);
      setCurrentTime(nextTime);
    }, 500);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) return;
      if (event.code === "Space" || event.key.toLowerCase() === "k") {
        event.preventDefault();
        togglePlayback();
      } else if (event.key === "ArrowRight" && event.shiftKey) {
        event.preventDefault();
        seekTo(progress + (duration ? (10 / duration) * 100 : 0));
      } else if (event.key === "ArrowLeft" && event.shiftKey) {
        event.preventDefault();
        seekTo(progress - (duration ? (10 / duration) * 100 : 0));
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        nextTrack();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        previousTrack();
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        setVolume(volumeRef.current + 0.05);
      } else if (event.key === "ArrowDown") {
        event.preventDefault();
        setVolume(volumeRef.current - 0.05);
      } else if (event.key.toLowerCase() === "m") {
        setVolume(volumeRef.current > 0 ? 0 : lastVolume);
      } else if (event.key === "Escape") {
        setQueueOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [duration, lastVolume, nextTrack, previousTrack, progress, seekTo, setVolume, togglePlayback]);

  useEffect(() => {
    if (!("mediaSession" in navigator)) return;
    const actions = {
      play: playCurrent,
      pause: pauseEngines,
      previoustrack: previousTrack,
      nexttrack: nextTrack,
      seekbackward: () => seekTo(progress - (duration ? (10 / duration) * 100 : 0)),
      seekforward: () => seekTo(progress + (duration ? (10 / duration) * 100 : 0)),
    };
    Object.entries(actions).forEach(([action, handler]) => {
      try { navigator.mediaSession.setActionHandler(action, handler); } catch { /* unsupported action */ }
    });
  }, [duration, nextTrack, pauseEngines, playCurrent, previousTrack, progress, seekTo]);

  useEffect(() => () => {
    window.clearTimeout(toastTimerRef.current);
    objectUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
  }, []);

  const onPointerMove = useCallback((event) => {
    if (!backgroundRef.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const x = event.clientX / window.innerWidth - 0.5;
    const y = event.clientY / window.innerHeight - 0.5;
    backgroundRef.current.style.setProperty("--par-x", x.toFixed(3));
    backgroundRef.current.style.setProperty("--par-y", y.toFixed(3));
  }, []);

  const addDroppedAudio = useCallback((files) => {
    const additions = files.map((file, index) => {
      const url = URL.createObjectURL(file);
      objectUrlsRef.current.push(url);
      return {
        title: file.name.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " "),
        artist: "Local file",
        duration: 0,
        src: url,
        cover: DEFAULT_COVER,
        id: `drop-${Date.now()}-${index}`,
      };
    });
    setTracks((queue) => [...queue, ...additions]);
    showToast(`${additions.length} ${additions.length === 1 ? "track" : "tracks"} added to the queue`);
  }, [showToast]);

  const useDroppedBackground = useCallback((file) => {
    const reader = new FileReader();
    reader.onload = () => {
      const value = String(reader.result);
      setBackgroundUrl(value);
      try { window.localStorage.setItem(BACKGROUND_KEY, value); }
      catch { showToast("Background changed for this session"); return; }
      showToast("Background updated");
    };
    reader.readAsDataURL(file);
  }, [showToast]);

  const handleDrop = useCallback((event) => {
    event.preventDefault();
    dragDepthRef.current = 0;
    setDropActive(false);
    const files = Array.from(event.dataTransfer.files || []);
    const image = files.find((file) => file.type.startsWith("image/"));
    const audio = files.filter((file) => file.type.startsWith("audio/") || /\.(mp3|m4a|wav|ogg)$/i.test(file.name));
    if (image) useDroppedBackground(image);
    if (audio.length) addDroppedAudio(audio);
    if (!image && !audio.length) showToast("Drop an image or audio file");
  }, [addDroppedAudio, showToast, useDroppedBackground]);

  const queueItems = useMemo(() => tracks.map((track, index) => ({ ...track, index })), [tracks]);

  return (
    <div
      className="site-shell"
      onPointerMove={onPointerMove}
      onDragEnter={(event) => { event.preventDefault(); dragDepthRef.current += 1; setDropActive(true); }}
      onDragOver={(event) => event.preventDefault()}
      onDragLeave={() => { dragDepthRef.current -= 1; if (dragDepthRef.current <= 0) { dragDepthRef.current = 0; setDropActive(false); } }}
      onDrop={handleDrop}
    >
      <div className="hero-bg" ref={backgroundRef} aria-hidden="true">
        <div className="hero-bg__image" style={{ "--bg-image": `url("${backgroundUrl}")` }} />
        <div className="hero-bg__grade" />
        <div className="hero-bg__grain" />
        <div className="hero-bg__glow" />
      </div>

      <div className="toran" aria-hidden="true">
        <svg width="100%" height="36" role="presentation">
          <defs>
            <pattern id="toran-tile" patternUnits="userSpaceOnUse" width="168" height="36">
              <path d="M0 4 Q42 10 84 4 Q126 10 168 4" fill="none" stroke="rgba(255,225,180,.5)" strokeWidth="1.25" />
              <g className="toran__flags">
                <path d="M6 5 L36 5 L21 26 Z" fill="#e8622c" />
                <path d="M48 8 L78 8 L63 29 Z" fill="#b3123a" />
                <path d="M90 5 L120 5 L105 26 Z" fill="#1f7a63" />
                <path d="M132 8 L162 8 L147 29 Z" fill="#e8a33d" />
                <circle cx="21" cy="28" r="1.8" fill="#ffd79a" />
                <circle cx="63" cy="31" r="1.8" fill="#ffd79a" />
                <circle cx="105" cy="28" r="1.8" fill="#ffd79a" />
                <circle cx="147" cy="31" r="1.8" fill="#ffd79a" />
              </g>
            </pattern>
          </defs>
          <rect width="100%" height="36" fill="url(#toran-tile)" />
        </svg>
      </div>

      <main className="stage">
        <div className="hud hud--clock"><DandiyaClock clock={clock} /></div>

        <div className="hud hud--presence">
          <div className="chip presence" aria-live="polite">
            <span className="presence__dot"><span className="presence__ping" /><span className="presence__core" /></span>
            <span className="presence__count">{presence ?? "—"}</span>
            <span className="presence__label">listening</span>
          </div>
        </div>

        <nav className="hud hud--links" aria-label="Listen elsewhere">
          {links.map((link) => (
            <a className="pill" href={link.url} target="_blank" rel="noopener noreferrer" aria-label={link.title} key={link.label}>
              <ExternalIcon name={link.icon} />
              <span className="pill__label">{link.label}</span>
              <svg className="pill__arrow" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          ))}
        </nav>

        <div className="brand">
          <h1 className="wordmark" lang="gu">{brand.nameGu}</h1>
          <p className="wordmark__sub">{brand.nameEn}</p>
          <p className="tagline">{brand.tagline}</p>
        </div>

        <div className="player-wrap">
          <div className={`player${isPlaying ? " is-playing" : ""}${trackKind === "spotify" ? " is-spotify" : ""}`}>
            <div className="player__aura" aria-hidden="true" />

            <div className="cover">
              <img
                alt={`${currentTrack?.title || "JALSO"} artwork`}
                src={currentTrack?.cover || DEFAULT_COVER}
                onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = DEFAULT_COVER; }}
              />
              <span className="cover__sheen" aria-hidden="true" />
              <span className="cover__eq" aria-hidden="true"><i /><i /><i /><i /></span>
            </div>

            <div className="meta">
              <div className="meta__text">
                <p className="meta__title" title={currentTrack?.title}>{currentTrack?.title || "Nothing queued yet"}</p>
                <p className="meta__artist">{currentTrack?.artist || "Drop an MP3 anywhere to add it"}</p>
              </div>

              <div className="scrub">
                <span className="scrub__time">{formatTime(currentTime)}</span>
                <label className="seek" aria-label="Seek through track">
                  <span className="seek__track"><span className="seek__fill" style={{ width: `${progress}%` }} /></span>
                  <span className="seek__thumb" style={{ left: `${progress}%` }} />
                  <input className="range-input" type="range" min="0" max="100" step="0.1" value={progress} onChange={(event) => seekTo(Number(event.target.value))} />
                </label>
                <span className="scrub__time scrub__time--total">{formatTime(duration)}</span>
              </div>

              {trackKind === "spotify" && <p className="via">Playing via Spotify — use the bar below</p>}
            </div>

            <div className="controls">
              <button type="button" className="ctrl" onClick={previousTrack} aria-label="Previous track">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M18.5 18V6L9 12z" /><path d="M6 5.5v13" /></svg>
              </button>

              <button type="button" className="ctrl ctrl--play" onClick={togglePlayback} aria-label={isPlaying ? "Pause" : "Play"} aria-pressed={isPlaying}>
                <span className="ctrl__ring" aria-hidden="true" />
                <svg className="icon-play" width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8.2 5.6a1 1 0 0 1 1.53-.85l8.4 5.4a1.2 1.2 0 0 1 0 2.02l-8.4 5.4a1 1 0 0 1-1.53-.85z" /></svg>
                <svg className="icon-pause" width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6.5" y="5" width="4" height="14" rx="1.6" /><rect x="13.5" y="5" width="4" height="14" rx="1.6" /></svg>
              </button>

              <button type="button" className="ctrl" onClick={nextTrack} aria-label="Next track">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5.5 6v12L15 12z" /><path d="M18 5.5v13" /></svg>
              </button>
            </div>

            <div className="extras">
              <div className="vol">
                <button type="button" className="ctrl ctrl--sm" onClick={() => setVolume(volume > 0 ? 0 : lastVolume)} aria-label={volume > 0 ? "Mute" : "Unmute"}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M11 5 6 9H3v6h3l5 4z" />
                    {volume > 0 && <path d="M15.5 8.5a5 5 0 0 1 0 7" />}
                  </svg>
                </button>
                <label className="vol__slider" aria-label="Volume">
                  <span className="vol__track"><span className="vol__fill" style={{ width: `${volume * 100}%` }} /></span>
                  <input className="range-input" type="range" min="0" max="1" step="0.01" value={volume} onChange={(event) => setVolume(Number(event.target.value))} />
                </label>
              </div>

              <button type="button" className="ctrl ctrl--sm" onClick={() => setQueueOpen((open) => !open)} aria-label="Show queue" aria-expanded={queueOpen}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M4 7h11M4 12h11M4 17h7" /><path d="M18 11.5v6.2" /><circle cx="16.4" cy="18" r="1.9" /></svg>
              </button>
            </div>
          </div>

          {trackKind === "spotify" && (
            <div className="sp-dock">
              <iframe title={`Play ${currentTrack.title} on Spotify`} src={`https://open.spotify.com/embed/track/${currentTrack.sp}?utm_source=generator`} width="100%" height="152" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy" />
            </div>
          )}

          {queueOpen && (
            <div className="queue">
              <div className="queue__head"><span>Up next</span><span className="queue__hint">space play · ← → track · ↑ ↓ volume</span></div>
              <ol className="queue__list">
                {queueItems.map((track) => (
                  <li key={track.id || track.yt || track.sp || `${track.title}-${track.index}`}>
                    <button type="button" className="queue__item" aria-current={track.index === currentIndex} onClick={() => { loadIndex(track.index, true); setQueueOpen(false); }}>
                      <span className="queue__num">{String(track.index + 1).padStart(2, "0")}</span>
                      <span className="queue__name">{track.title} <span className="queue__by">— {track.artist}</span></span>
                      <span className="queue__len">{formatTime(track.duration)}</span>
                    </button>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>

        {toast && <div className="toast" role="status">{toast}</div>}
        <div className={`dropzone${dropActive ? " is-active" : ""}`} aria-hidden="true"><span>Drop to add</span></div>
      </main>

      <audio
        ref={audioRef}
        preload="metadata"
        onPlay={() => setPlayingState(true)}
        onPause={() => setPlayingState(false)}
        onEnded={nextTrack}
        onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
        onLoadedMetadata={(event) => setDuration(event.currentTarget.duration || currentTrack?.duration || 0)}
        onError={() => trackKind === "audio" && showToast("That audio file could not be played")}
      />
      <div className="yt-host" aria-hidden="true"><div ref={youtubeHostRef} /></div>
    </div>
  );
}
