"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { brand, initialTracks, links } from "./data";
import Embers from "./Embers";

const DEFAULT_COVER = "/assets/cover-default.svg";
const DEFAULT_BACKGROUND = "/assets/assetsbg.jpg";
const BACKGROUND_KEY = "jalso-background-v2";
const ORDER_KEY = "jalso-queue-order-v1";
const SHUFFLE_KEY = "jalso-shuffle";
const ARC_LENGTH = 2 * Math.PI * 17;

function shuffled(list) {
  const next = list.slice();
  for (let i = next.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [next[i], next[j]] = [next[j], next[i]];
  }
  return next;
}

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
  // Each track carries its position in data.js as `origin`, so a custom order
  // can be saved and replayed later even if the playlist itself is edited.
  const [tracks, setTracks] = useState(() => initialTracks.map((track, index) => ({ ...track, origin: index })));
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(initialTracks[0].duration);
  // Open at full volume. This is the player's own level — a web page cannot
  // touch the device's hardware volume, which stays under the user's buttons.
  const [volume, setVolumeState] = useState(1);
  const [lastVolume, setLastVolume] = useState(1);
  const [queueOpen, setQueueOpen] = useState(false);
  const [dropActive, setDropActive] = useState(false);
  const [backgroundUrl, setBackgroundUrl] = useState(DEFAULT_BACKGROUND);
  const [presence, setPresence] = useState(null);
  const [toast, setToast] = useState("");
  const [needsSoundTap, setNeedsSoundTap] = useState(false);
  const [dragIndex, setDragIndex] = useState(null);
  const [dropIndex, setDropIndex] = useState(null);
  // On by default: a fixed running order makes this no different from playing
  // the playlist in a music app, so every visit gets its own sequence.
  const [shuffle, setShuffle] = useState(true);
  const [loadingTrack, setLoadingTrack] = useState(false);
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
  const leaveTimerRef = useRef(null);
  const volumeRef = useRef(1);
  const dragDepthRef = useRef(0);
  const mutedStartRef = useRef(false);
  const skipReloadRef = useRef(false);
  const orderRestoredRef = useRef(false);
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
    if (value) setLoadingTrack(false);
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

  // If the set autoplayed muted, the first press of play means "let me hear it"
  // rather than "pause" — bring the sound up and keep going.
  const togglePlayback = useCallback(() => {
    if (mutedStartRef.current) {
      try {
        youtubePlayerRef.current?.unMute?.();
        youtubePlayerRef.current?.setVolume?.(volumeRef.current * 100);
      } catch { /* ignore */ }
      mutedStartRef.current = false;
      setNeedsSoundTap(false);
      if (!playingRef.current) playCurrent();
      return;
    }
    if (playingRef.current) pauseEngines();
    else playCurrent();
  }, [pauseEngines, playCurrent]);

  const loadIndex = useCallback((index, autoplay = true) => {
    const queue = tracksRef.current;
    if (!queue.length) return;
    const nextIndex = (index + queue.length) % queue.length;
    pendingAutoplayRef.current = autoplay;

    // Choosing a song is a request to hear it, so lift a silent autoplay.
    if (autoplay && mutedStartRef.current) {
      try {
        youtubePlayerRef.current?.unMute?.();
        youtubePlayerRef.current?.setVolume?.(volumeRef.current * 100);
      } catch { /* ignore */ }
      mutedStartRef.current = false;
      setNeedsSoundTap(false);
    }
    // YouTube takes a couple of seconds to swap videos; without this the title
    // changes and nothing else does, which reads as nothing happening.
    if (autoplay) setLoadingTrack(true);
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
    // Heartbeats already bring the count back while a song plays, and nobody is
    // reading the badge in a hidden tab, so only ask when it's needed.
    const refresh = () => {
      if (!playingRef.current && document.visibilityState === "visible") syncPresence("count");
    };
    syncPresence("count");
    const timer = window.setInterval(refresh, 10_000);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [syncPresence]);

  useEffect(() => {
    if (!isPlaying) return undefined;
    window.clearTimeout(leaveTimerRef.current);
    syncPresence("heartbeat");
    const timer = window.setInterval(() => syncPresence("heartbeat"), 12_000);
    return () => {
      window.clearInterval(timer);
      // Playback stops for a moment between songs; wait before leaving so the
      // count doesn't dip and recover on every track change.
      leaveTimerRef.current = window.setTimeout(() => syncPresence("leave"), 6_000);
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

  // Start the set the moment the page opens.
  //
  // Browsers refuse to autoplay audible media until a visitor has interacted
  // with the site, and no setting overrides that. What they do allow is MUTED
  // autoplay — so this tries three things in order:
  //
  //   1. play with sound. Works for anyone the browser already trusts, which
  //      quickly comes to include you on your own site.
  //   2. if that was blocked, play muted, so the set is genuinely rolling the
  //      instant the page opens.
  //   3. the play button brings the sound up.
  //
  // Nothing listens for clicks on the page at large — pressing play is the only
  // way to start or unmute, so clicking around the artwork never triggers audio.
  useEffect(() => {
    let disposed = false;

    const yt = () => youtubePlayerRef.current;

    const startWithSound = () => {
      if (disposed || playingRef.current) return;
      const track = tracksRef.current[currentIndexRef.current];
      if (!track) return;
      pendingAutoplayRef.current = true;
      // YouTube still booting — onReady will pick this up and load it.
      if (track.yt && !youtubeReadyRef.current) return;
      playCurrent();
    };

    const startSilently = () => {
      if (disposed || playingRef.current || mutedStartRef.current) return;
      const track = tracksRef.current[currentIndexRef.current];
      if (!track?.yt || !youtubeReadyRef.current) return;
      try {
        yt()?.mute?.();
        yt()?.playVideo?.();
        mutedStartRef.current = true;
        setNeedsSoundTap(true);
      } catch { /* the play button is still there */ }
    };

    // Opening the link in a background tab defers media start until the tab is
    // actually looked at, so try again the moment it becomes visible.
    const onVisible = () => {
      if (disposed || document.visibilityState !== "visible" || playingRef.current) return;
      startWithSound();
      window.setTimeout(startSilently, 900);
    };

    document.addEventListener("visibilitychange", onVisible);

    const audible = window.setTimeout(startWithSound, 700);
    const silent = window.setTimeout(startSilently, 2400);

    return () => {
      disposed = true;
      document.removeEventListener("visibilitychange", onVisible);
      window.clearTimeout(audible);
      window.clearTimeout(silent);
    };
  }, [playCurrent]);

  useEffect(() => {
    const track = tracks[currentIndex];
    if (!track) return;

    // Reordering the queue changes `tracks`, but the song playing hasn't
    // changed — reloading it here would restart it mid-play.
    if (skipReloadRef.current) {
      skipReloadRef.current = false;
      return;
    }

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

  /* ── custom queue order ───────────────────────────────────────────
     Move a track to a new position. Whatever is playing keeps playing:
     its index is remapped and the reload is suppressed.              */
  const moveTrack = useCallback((from, to) => {
    const queue = tracksRef.current;
    const target = Math.max(0, Math.min(queue.length - 1, to));
    if (from === target || from < 0 || from >= queue.length) return;

    const next = queue.slice();
    const [moved] = next.splice(from, 1);
    next.splice(target, 0, moved);

    const current = currentIndexRef.current;
    let nextCurrent = current;
    if (current === from) nextCurrent = target;
    else if (from < current && target >= current) nextCurrent = current - 1;
    else if (from > current && target <= current) nextCurrent = current + 1;

    skipReloadRef.current = true;
    tracksRef.current = next;
    setTracks(next);
    if (nextCurrent !== current) {
      currentIndexRef.current = nextCurrent;
      setCurrentIndex(nextCurrent);
    }
  }, []);

  const resetOrder = useCallback(() => {
    const playing = tracksRef.current[currentIndexRef.current];
    const next = initialTracks.map((track, index) => ({ ...track, origin: index }));
    // keep anything dropped in during this session, at the end
    const dropped = tracksRef.current.filter((track) => track.origin === undefined);
    const restored = [...next, ...dropped];

    const nextCurrent = Math.max(0, restored.findIndex((track) => (
      playing?.origin !== undefined ? track.origin === playing.origin : track.src === playing?.src
    )));

    skipReloadRef.current = true;
    tracksRef.current = restored;
    setTracks(restored);
    currentIndexRef.current = nextCurrent;
    setCurrentIndex(nextCurrent);
    // going back to the playlist order means shuffle is no longer wanted
    setShuffle(false);
    try {
      window.localStorage.removeItem(ORDER_KEY);
      window.localStorage.setItem(SHUFFLE_KEY, "0");
    } catch { /* private mode */ }
    showToast("Playlist order restored");
  }, [showToast]);

  /* Deal a fresh random running order. Called on load so every visit opens on a
     different song, and from the shuffle button — which keeps whatever is
     playing where it is, so the music doesn't jump under you. */
  const reshuffle = useCallback((keepCurrent) => {
    const queue = tracksRef.current;
    if (queue.length < 2) return;

    const playing = queue[currentIndexRef.current];
    const next = shuffled(queue);

    if (keepCurrent && playing) {
      const at = next.indexOf(playing);
      if (at > -1) {
        next.splice(at, 1);
        next.splice(currentIndexRef.current, 0, playing);
      }
      skipReloadRef.current = true;   // same song, new neighbours
    }

    tracksRef.current = next;
    setTracks(next);
  }, []);

  const toggleShuffle = useCallback(() => {
    setShuffle((on) => {
      const next = !on;
      try { window.localStorage.setItem(SHUFFLE_KEY, next ? "1" : "0"); } catch { /* private mode */ }
      if (next) {
        reshuffle(true);
        showToast("Shuffle on — surprise me");
      } else {
        showToast("Shuffle off — playlist order");
      }
      return next;
    });
  }, [reshuffle, showToast]);

  // First mount: shuffle for a fresh sequence, or honour a saved custom order.
  useEffect(() => {
    if (orderRestoredRef.current) return;
    orderRestoredRef.current = true;

    let wantShuffle = true;
    try {
      const saved = window.localStorage.getItem(SHUFFLE_KEY);
      if (saved !== null) wantShuffle = saved === "1";
    } catch { /* private mode — stay with the default */ }
    setShuffle(wantShuffle);

    // Shuffling has to happen after mount, not during render: the server and
    // the client would otherwise disagree on the order and hydration would fail.
    if (wantShuffle) {
      const base = initialTracks.map((track, index) => ({ ...track, origin: index }));
      const next = shuffled(base);
      tracksRef.current = next;
      setTracks(next);
      return;
    }

    let saved;
    try { saved = JSON.parse(window.localStorage.getItem(ORDER_KEY) || "null"); }
    catch { return; }
    if (!Array.isArray(saved) || !saved.length) return;

    const byOrigin = new Map(initialTracks.map((track, index) => [index, { ...track, origin: index }]));
    const ordered = saved.map((origin) => byOrigin.get(origin)).filter(Boolean);
    saved.forEach((origin) => byOrigin.delete(origin));
    // tracks added to data.js since the order was saved go on the end
    const restored = [...ordered, ...byOrigin.values()];
    if (restored.length !== initialTracks.length) return;

    skipReloadRef.current = true;
    tracksRef.current = restored;
    setTracks(restored);
  }, []);

  // Persist a hand-made order. A shuffled order is deliberately not saved —
  // it is meant to be different next time.
  useEffect(() => {
    if (!orderRestoredRef.current || shuffle) return;
    const order = tracks.filter((track) => track.origin !== undefined).map((track) => track.origin);
    if (order.length !== initialTracks.length) return;
    const isOriginal = order.every((origin, index) => origin === index);
    try {
      if (isOriginal) window.localStorage.removeItem(ORDER_KEY);
      else window.localStorage.setItem(ORDER_KEY, JSON.stringify(order));
    } catch { /* private mode — the order just won't survive a reload */ }
  }, [tracks, shuffle]);


  return (
    <div
      className="site-shell"
      onPointerMove={onPointerMove}
      // Only files should raise the drop overlay — dragging a queue row around
      // is an internal reorder, not an import.
      onDragEnter={(event) => {
        if (!event.dataTransfer.types?.includes("Files")) return;
        event.preventDefault();
        dragDepthRef.current += 1;
        setDropActive(true);
      }}
      onDragOver={(event) => { if (event.dataTransfer.types?.includes("Files")) event.preventDefault(); }}
      onDragLeave={(event) => {
        if (!event.dataTransfer.types?.includes("Files")) return;
        dragDepthRef.current -= 1;
        if (dragDepthRef.current <= 0) { dragDepthRef.current = 0; setDropActive(false); }
      }}
      onDrop={handleDrop}
    >
      <div className="hero-bg" ref={backgroundRef} aria-hidden="true">
        {/* drift and beat are separate layers so they don't fight over transform */}
        <div className="hero-bg__drift">
          <div className="hero-bg__image" style={{ "--bg-image": `url("${backgroundUrl}")` }} />
        </div>
        <div className="hero-bg__rays" />
        <Embers active={isPlaying} />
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
            <span className="presence__count">{isPlaying ? Math.max(1, presence ?? 1) : presence ?? "—"}</span>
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
          {needsSoundTap && (
            <button type="button" className="sound-cue" onClick={togglePlayback}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M11 5 6 9H3v6h3l5 4z" /><path d="m17 9 4 6M21 9l-4 6" />
              </svg>
              Playing silently — press play for sound
            </button>
          )}

          <div className={`player${isPlaying ? " is-playing" : ""}${loadingTrack ? " is-loading" : ""}${trackKind === "spotify" ? " is-spotify" : ""}`}>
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
                <span className="ctrl__spinner" aria-hidden="true" />
                <svg className="icon-play" width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8.2 5.6a1 1 0 0 1 1.53-.85l8.4 5.4a1.2 1.2 0 0 1 0 2.02l-8.4 5.4a1 1 0 0 1-1.53-.85z" /></svg>
                <svg className="icon-pause" width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6.5" y="5" width="4" height="14" rx="1.6" /><rect x="13.5" y="5" width="4" height="14" rx="1.6" /></svg>
              </button>

              <button type="button" className="ctrl" onClick={nextTrack} aria-label="Next track">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5.5 6v12L15 12z" /><path d="M18 5.5v13" /></svg>
              </button>
            </div>

            <div className="extras">
              <button
                type="button"
                className={`ctrl ctrl--sm${shuffle ? " is-on" : ""}`}
                onClick={toggleShuffle}
                aria-label={shuffle ? "Shuffle on — turn off" : "Shuffle off — turn on"}
                aria-pressed={shuffle}
                title={shuffle ? "Shuffle on" : "Shuffle off"}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M16 3h5v5" /><path d="M4 20 21 3" />
                  <path d="M21 16v5h-5" /><path d="m15 15 6 6" /><path d="M4 4l5 5" />
                </svg>
              </button>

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
              <div className="queue__head">
                <span>Up next</span>
                <span className="queue__hint">drag to reorder · space play · ← → track</span>
                <button type="button" className="queue__reset" onClick={resetOrder}>Reset order</button>
              </div>
              <ol className="queue__list">
                {/* The same song can appear twice in a playlist, so the queue
                    position is the only reliably unique key here. */}
                {queueItems.map((track) => (
                  <li
                    key={`${track.index}-${track.yt || track.sp || track.title}`}
                    className={`queue__row${dragIndex === track.index ? " is-dragging" : ""}${dropIndex === track.index && dragIndex !== track.index ? " is-drop-target" : ""}`}
                    draggable
                    onDragStart={(event) => {
                      setDragIndex(track.index);
                      event.dataTransfer.effectAllowed = "move";
                      // marks this as an internal reorder, not a file drop
                      event.dataTransfer.setData("application/x-jalso-track", String(track.index));
                      event.dataTransfer.setData("text/plain", String(track.index));
                    }}
                    onDragOver={(event) => {
                      if (dragIndex === null) return;
                      event.preventDefault();
                      event.stopPropagation();
                      event.dataTransfer.dropEffect = "move";
                      setDropIndex(track.index);
                    }}
                    onDrop={(event) => {
                      if (dragIndex === null) return;
                      event.preventDefault();
                      event.stopPropagation();
                      moveTrack(dragIndex, track.index);
                      setDragIndex(null);
                      setDropIndex(null);
                    }}
                    onDragEnd={() => { setDragIndex(null); setDropIndex(null); }}
                  >
                    <span className="queue__grip" aria-hidden="true">
                      <svg width="10" height="16" viewBox="0 0 10 16" fill="currentColor">
                        <circle cx="2" cy="3" r="1.4" /><circle cx="8" cy="3" r="1.4" />
                        <circle cx="2" cy="8" r="1.4" /><circle cx="8" cy="8" r="1.4" />
                        <circle cx="2" cy="13" r="1.4" /><circle cx="8" cy="13" r="1.4" />
                      </svg>
                    </span>

                    <button type="button" className="queue__item" aria-current={track.index === currentIndex} onClick={() => { loadIndex(track.index, true); setQueueOpen(false); }}>
                      <span className="queue__num">{String(track.index + 1).padStart(2, "0")}</span>
                      <span className="queue__name">{track.title} <span className="queue__by">— {track.artist}</span></span>
                      <span className="queue__len">{formatTime(track.duration)}</span>
                    </button>

                    {/* dragging is awkward on a touchscreen, so offer buttons too */}
                    <span className="queue__move">
                      <button type="button" onClick={() => moveTrack(track.index, track.index - 1)} disabled={track.index === 0} aria-label={`Move ${track.title} up`}>
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m6 15 6-6 6 6" /></svg>
                      </button>
                      <button type="button" onClick={() => moveTrack(track.index, track.index + 1)} disabled={track.index === queueItems.length - 1} aria-label={`Move ${track.title} down`}>
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                      </button>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>

        <p className="credit">
          Hosted by{" "}
          <a href="https://github.com/AtharvaDhakan" target="_blank" rel="noopener noreferrer">
            Atharva Dhakan
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
            </svg>
          </a>
        </p>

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
