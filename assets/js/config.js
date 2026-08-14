/* ═══════════════════════════════════════════════════════════════
   JALSO — everything you'd want to change lives here.
   ═══════════════════════════════════════════════════════════════ */

window.JALSO = {

  /* ── your name / branding ─────────────────────────────────────
     nameGu  → the big wordmark in the middle, Gujarati script
     nameEn  → the small spaced-out line under it                */
  brand: {
    nameGu: "જલસો",
    nameEn: "JALSO",
    tagline: "Pull up a chair, the night is young",
    documentTitle: "JALSO",
  },

  /* ── background photo ─────────────────────────────────────────
     Save your image as  assets/bg.jpg  and you're done.
     You can also just drag an image file onto the page — it gets
     remembered in this browser until you clear it.               */
  background: "assets/bg.jpg",

  /* ── top-right links ────────────────────────────────────────── */
  links: [
    { icon: "spotify", label: "Spotify",
      url: "https://open.spotify.com/playlist/0N2kjmKOg2o6Fa1K85KKn6",
      title: "Open the playlist on Spotify" },
    { icon: "ytmusic", label: "YT Music", url: "https://music.youtube.com/", title: "Open on YouTube Music" },
  ],

  /* ── the playlist ─────────────────────────────────────────────

     Your Spotify playlist, matched to YouTube so every track plays
     FULL LENGTH and rolls straight into the next one.

     Sources, in the order the player prefers them:

       src: "music/song.mp3"   a file you own   → full length
       yt:  "VIDEO_ID"         YouTube embed    → full length
       sp:  "TRACK_ID"         Spotify embed    → 30s unless Premium

     Every track below has both a YouTube id (what actually plays)
     and its Spotify id (kept as a fallback). Add `src:` to any
     track and your own file wins.                                */
  tracks: [
    { title: "Dhun Laagi", artist: "Sachin-Jigar, Siddharth Amit Bhavsar", duration: 274,
      yt: "TxidFkYHDfI", sp: "3CgkkWpIRsJFzHR9gFPFrn",
      cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e020524959667b95bc2102c8c77" },

    { title: "Vhalam Aavo Ne", artist: "Sachin-Jigar, Jigardan Gadhavi", duration: 320,
      yt: "Ai1du5CG85g", sp: "1BaLGwnoaiPdViWnh7ogbs",
      cover: "https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e0286473ec5c5a510cb853f69ca" },

    { title: "Khalasi", artist: "Aditya Gadhvi, Achint", duration: 264,
      yt: "t7wSjy9Lv-o", sp: "5LSAafg2oH9YPgf3EG17iw",
      cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02a6f83b62be5e3dea563f6d79" },

    { title: "Dwarika No Naath", artist: "Jaysinh Gadhavi, Smmit Jay", duration: 225,
      yt: "4CMFhc8N6gk", sp: "73qTU71HW5yRYgeEwj2qIp",
      cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02d7bbba84212f3be35630cc0b" },

    { title: "Mann Mohi Gayu", artist: "Meet Patel, S.G.R", duration: 258,
      yt: "v8X2i0r_4ws", sp: "4HEQBjNJ2PkWQ09UZOwuiB",
      cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e020f4f2bdf33d8fd9b7e4ece47" },

    { title: "Madhro Darudo", artist: "Jignesh Barot, Parth Bharat Thakkar", duration: 257,
      yt: "I0WLhnqJggA", sp: "19YVrZXy3qJUWFacvtY5Dw",
      cover: "https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e021e1c14834e4f2088657c62c6" },

    { title: "Ranchhod Rangila", artist: "Rajesh Ahir, Sabhiben Ahir", duration: 280,
      yt: "-6oAZwTGD2c", sp: "3ndiJNuXBeTedNMK7e3InY",
      cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02e2c20d49fbd046bfc5b4b079" },

    { title: "Luv Ni Love Storys", artist: "Yashika Sikka, Aditya Gadhvi", duration: 167,
      yt: "1VbTLIv7ZQ0", sp: "3Ax1ZScFkcO0cIUY8N5kbf",
      cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02aaf54b97ec0aa9fe8ae4f23d" },

    { title: "Naagar Nandji Na Laal", artist: "Aditya Gadhvi", duration: 315,
      yt: "iraezTzB938", sp: "2ulKbV2d3ZKRaA2CnjNhmx",
      cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02fe6d807a5ab446e58f95b106" },

    { title: "Rang Bhini Radha", artist: "Aditya Gadhvi", duration: 256,
      yt: "JYLEyMvj6sE", sp: "2Di7IM4TqsQfn52XV2lpfI",
      cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e027fb35c0be0f9cc0288b66b65" },

    { title: "Char Char Bangdi Vali", artist: "Kinjal Dave", duration: 185,
      yt: "Ta0urQSS1hY", sp: "3aJ4TCaUebbNZRncpKAK4V",
      cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02fb14c4721bdf86f832138071" },

    { title: "Leri Lala", artist: "Kinjal Dave", duration: 342,
      yt: "TU1SlvlQ_jY", sp: "0GRDKuPrmYzLKWgUsk9MGh",
      cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02aa4c7e5434823a4b201c1225" },

    { title: "Gal Goto Me Zuki Ne Lidho", artist: "Geeta Rabari", duration: 120,
      yt: "BTMKVVauWs4", sp: "69cw5iSvuojVth8FUBimix",
      cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02ef26d800cb0ecc7bf6f79c32" },

    { title: "Tetudo 2", artist: "Geeta Rabari, Rahul Munjariya", duration: 280,
      yt: "5MMqwxJ3VBY", sp: "6EBnRH4lW1mMMyVoBreG6K",
      cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e0292256cef11017e69dcd733e5" },

    { title: "Kanudo Zilva Hendyo", artist: "Geeta Rabari", duration: 109,
      yt: "1suCqjpIOOU", sp: "17gUwLJJOsKpmcIOQkQnl2",
      cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e029c6dff91343bd9ae8e767e99" },

    // the only cut on YouTube from Geeta Rabari's own channel is an extended
    // live version — longer than the 3:28 studio track on Spotify
    { title: "Vithal Vithal Vithala", artist: "Geeta Rabari", duration: 643,
      yt: "TujqDgUDnOM", sp: "4Z5U33SIiCAerPmn8akWYD",
      cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02ef26d800cb0ecc7bf6f79c32" },

    { title: "Rona Ser Ma", artist: "Geeta Rabari, Mayur Nadiya", duration: 323,
      yt: "35mYQ8bqp1A", sp: "2s2HwMUrRQJzYSMWQbdyZO",
      cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e0290b1dc1f4098b9a163ff59dd" },
  ],

  /* ── behaviour ────────────────────────────────────────────── */
  options: {
    shuffle: false,       // shuffle the queue on load
    loop: true,           // wrap around at the end of the playlist
    volume: 0.8,          // 0 → 1
    autoplayOnFirstClick: true,   // browsers block sound until you interact
    showPresence: true,   // the green "listening" counter
    presenceBase: 26,     // roughly how many it should hover around
    clockPeriodLabels: true,      // MORNING / AFTERNOON / EVENING / NIGHT
    accentFromArtwork: true,      // tint the player with the cover's dominant colour
    parallax: true,       // background drifts with the pointer
  },
};
