export const brand = {
  nameGu: "જલસો",
  nameEn: "JALSO",
  tagline: "Pull up a chair, the night is young",
};

export const links = [
  {
    icon: "spotify",
    label: "Spotify",
    url: "https://open.spotify.com/playlist/2j8hxtcspmICWGrXzAlcyM",
    title: "Open the playlist on Spotify",
  },
  {
    icon: "youtube",
    label: "YT Music",
    url: "https://music.youtube.com/playlist?list=PLIXEcbX5NkgU",
    title: "Open the playlist on YouTube Music",
  },
];

/* ── the playlist ──────────────────────────────────────────────────
   All 60 tracks from the Spotify playlist "Gujarati🤪", kept in exactly
   the order they're arranged there — Vhalam Aavo Ne opens the set.

   Sources, in the order the player prefers them:
     src  a file under public/music  → full length
     yt   a YouTube video id         → full length
     sp   a Spotify track id         → 30s unless the listener has Premium

   Every track has a `yt` id, so nothing falls back to a 30s preview. Each
   one was checked to confirm the video exists and allows embedding, and `duration` is the
   real length of that video, so the queue times are honest.
   ────────────────────────────────────────────────────────────────── */
export const initialTracks = [
  { title: "Vhalam Aavo Ne", artist: "Sachin-Jigar, Jigardan Gadhavi", duration: 320, yt: "Ai1du5CG85g", sp: "1BaLGwnoaiPdViWnh7ogbs", cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e0286473ec5c5a510cb853f69ca" },
  { title: "Dwarika No Naath", artist: "Jaysinh Gadhavi, Smmit Jay", duration: 225, yt: "4CMFhc8N6gk", sp: "73qTU71HW5yRYgeEwj2qIp", cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02d7bbba84212f3be35630cc0b" },
  { title: "Saibo Re", artist: "Kirtidan Gadhvi, Priya Saraiya", duration: 225, yt: "qxSZBfx7Ar8", sp: "47hX7yJwYy5gkkgR7geDGs", cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02af44d2934fe20c8c03e27dbe" },
  { title: "Madhro Darudo", artist: "Jignesh Barot, Parth Bharat Thakkar", duration: 257, yt: "I0WLhnqJggA", sp: "19YVrZXy3qJUWFacvtY5Dw", cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e021e1c14834e4f2088657c62c6" },
  { title: "Naagar Nandji Na Laal", artist: "Aditya Gadhvi", duration: 315, yt: "iraezTzB938", sp: "2ulKbV2d3ZKRaA2CnjNhmx", cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02fe6d807a5ab446e58f95b106" },
  { title: "Dhun Laagi", artist: "Sachin-Jigar, Siddharth Amit Bhavsar", duration: 274, yt: "TxidFkYHDfI", sp: "7D6kS3X9aFpFcDV51GK2TZ", cover: "https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e0286473ec5c5a510cb853f69ca" },
  { title: "Rang Bhini Radha", artist: "Aditya Gadhvi", duration: 256, yt: "JYLEyMvj6sE", sp: "2Di7IM4TqsQfn52XV2lpfI", cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e027fb35c0be0f9cc0288b66b65" },
  { title: "Baby Mood Ma Nathi", artist: "Umesh Barot, Dhaval Kapadiya", duration: 312, yt: "eGl2gfGzoME", sp: "3crNwZik0j8FsXmPirDjf2", cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02bcd5ef0bf0bca9c4ccb12ec4" },
  { title: "Hath Ma Chhe Whisky", artist: "Jignesh Kaviraj, Mayur Nadiya", duration: 320, yt: "EDDcrfDLCow", sp: "0ax2KUsjrp4IrDmAyu965R", cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02cbef3129d93542d3ff5f42c6" },
  { title: "Leri Lala", artist: "Kinjal Dave", duration: 342, yt: "TU1SlvlQ_jY", sp: "0GRDKuPrmYzLKWgUsk9MGh", cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02aa4c7e5434823a4b201c1225" },
  { title: "Lagyo Prityu No Rang", artist: "Umesh Barot", duration: 349, yt: "urx_QZC4QR0", sp: "5OotlhU3HKVfWZmtu591AZ", cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02c4b4f9431ad1d1923fb490d2" },
  { title: "Rasiyo Rupalo", artist: "Jignesh Barot", duration: 327, yt: "kMWCeatSnmU", sp: "4AqL4ybWaNPEmH617VuqXV", cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02f1fa6a48210b15f6990b91b3" },
  { title: "Sorath", artist: "Aghori Muzik, Hariom Gadhavi", duration: 249, yt: "34B7S-bEBbc", sp: "3g5bWKtvWuGm4ieUglA3TW", cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e023177a61c13d3781efedca1c8" },
  { title: "Moj Ma", artist: "Kinjal Dave", duration: 360, yt: "_YwBk5A9Y-k", sp: "4jRuZIWkezcLyGw7rWOPar", cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02cef3bec2d6476b07ad477045" },
  { title: "Dwarika No Naath", artist: "Jaysinh Gadhavi, Smmit Jay", duration: 225, yt: "4CMFhc8N6gk", sp: "1562sW6y1DTaObngmoy8X4", cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e0256f6f47e823f97472573d9bd" },
  { title: "Gal Goto Me Zuki Ne Lidho", artist: "Geeta Rabari", duration: 120, yt: "BTMKVVauWs4", sp: "69cw5iSvuojVth8FUBimix", cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02ef26d800cb0ecc7bf6f79c32" },

  // same as track 8 — the playlist has it twice
  { title: "Baby Mood Ma Nathi", artist: "Umesh Barot, Dhaval Kapadiya", duration: 312, yt: "eGl2gfGzoME", sp: "3crNwZik0j8FsXmPirDjf2", cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02bcd5ef0bf0bca9c4ccb12ec4" },

  { title: "Khalasi", artist: "Aditya Gadhvi, Achint", duration: 264, yt: "t7wSjy9Lv-o", sp: "5LSAafg2oH9YPgf3EG17iw", cover: "https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e02a6f83b62be5e3dea563f6d79" },
  { title: "Mann Mohi Gayu", artist: "Meet Patel, S.G.R", duration: 258, yt: "v8X2i0r_4ws", sp: "4HEQBjNJ2PkWQ09UZOwuiB", cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e020f4f2bdf33d8fd9b7e4ece47" },
  { title: "Ranchhod Rangila", artist: "Rajesh Ahir, Sabhiben Ahir", duration: 280, yt: "-6oAZwTGD2c", sp: "3ndiJNuXBeTedNMK7e3InY", cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02e2c20d49fbd046bfc5b4b079" },
  { title: "Luv Ni Love Storys", artist: "Yashika Sikka, Aditya Gadhvi", duration: 167, yt: "1VbTLIv7ZQ0", sp: "3Ax1ZScFkcO0cIUY8N5kbf", cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02aaf54b97ec0aa9fe8ae4f23d" },
  { title: "Char Char Bangdi Vali", artist: "Kinjal Dave", duration: 185, yt: "Ta0urQSS1hY", sp: "3aJ4TCaUebbNZRncpKAK4V", cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02fb14c4721bdf86f832138071" },
  { title: "Tetudo 2", artist: "Geeta Rabari, Rahul Munjariya", duration: 280, yt: "5MMqwxJ3VBY", sp: "6EBnRH4lW1mMMyVoBreG6K", cover: "https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e0292256cef11017e69dcd733e5" },
  { title: "Kanudo Zilva Hendyo", artist: "Geeta Rabari", duration: 109, yt: "1suCqjpIOOU", sp: "17gUwLJJOsKpmcIOQkQnl2", cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e029c6dff91343bd9ae8e767e99" },
  { title: "Rona Ser Ma", artist: "Geeta Rabari, Mayur Nadiya", duration: 323, yt: "35mYQ8bqp1A", sp: "2s2HwMUrRQJzYSMWQbdyZO", cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e0290b1dc1f4098b9a163ff59dd" },
  { title: "Ek Patan Sher Ni", artist: "Aditya Gadhvi", duration: 110, yt: "T-VHUN6JuhE", sp: "0F4irofzIvcfKBwXkk3fqN", cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02b7096e3c909644b6b5f848d2" },
  { title: "Rasiyo Rupalo Rang Reliyo", artist: "Kirtidan Gadhvi", duration: 137, yt: "OhP4ryQCfZ8", sp: "440zbBrNJMaTJS43hWpwzO", cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e025b775b06696b19bc98590b07" },
  { title: "Helo Maro Saambhlo", artist: "Aditya Gadhvi", duration: 96, yt: "YBbGm5ko3t0", sp: "0wy66na07FLDUgz9vrBzEe", cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02b7096e3c909644b6b5f848d2" },
  { title: "Chaniyacholi", artist: "Jigardan Gadhavi", duration: 214, yt: "EG4gFxczkH8", sp: "7f7Ia77tMe0YhwhPOJIIl3", cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02d851c657d5ba3f15737ac507" },
  { title: "Kon Halave Limbadi", artist: "Mukesh Choudhary, Kesar Bavadia", duration: 164, yt: "LLEUPINDCaU", sp: "7sCdBLykly0BIccUGW8xBP", cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e0209617f4876d4ee0f2e538142" },
  { title: "Popat Bole", artist: "Rakesh Barot, Jahnvi Shrimankar", duration: 209, yt: "KGNo9rx9LVY", sp: "3cm8j9W8mTYDqz1CNknGBV", cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02785b0972c0781101da40b472" },
  { title: "Tetudo", artist: "Geeta Rabari", duration: 117, yt: "PQDzwdxoKDo", sp: "6VxhTYDfHqcjisf4GMpk2e", cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e024ee8d4927b2e0bc57b87c5e1" },
  { title: "Saybo Re Govaliyo", artist: "Aishwarya Majmudar", duration: 115, yt: "ptrp0EL9Zic", sp: "1PGpfr8JacZu38LQnSqurp", cover: "https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e023fe87fe9d0e685a6c7cd9a3a" },

  // Spotify has an 87s DJ edit; YouTube only has the full recording
  { title: "Dholida Dhol Re Vagad", artist: "Rupal Doshi", duration: 481, yt: "lPO7G8wlCqQ", sp: "42O1QmX5g1wH4RPfJJLEZ2", cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e028aad194869c26d5ab8d8c327" },

  { title: "Gori Radha Ne Kado Kaan", artist: "Kirtidan Gadhvi", duration: 331, yt: "jvZEwJ2V6m8", sp: "0Jinv3ibvatYOkqQyQYfeO", cover: "https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e02cb5b4bd3ad9c8c79dc9ec338" },
  { title: "Navlaakhaai Lobadiyaliyu", artist: "Aditya Gadhvi", duration: 111, yt: "rPQ3TdzSt-Q", sp: "4iQ2d5qM0CyYgIfbhKTAYs", cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02b7096e3c909644b6b5f848d2" },
  { title: "Kamariya", artist: "Lijo George, Dj Chetas, Darshan Raval", duration: 256, yt: "nfrfUSuFlow", sp: "5HJvDTnAaDWqhsE841I1QR", cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02db65c78dd48dfb2acf1c5875" },
  { title: "Dholida", artist: "Sanjay Leela Bhansali, Jahnvi Shrimankar", duration: 181, yt: "jmzr_dJJcjw", sp: "3e1JStKIIfidujpSzjqv3F", cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e028cc367c22cb50f8e2d0f9777" },
  { title: "Vichudo", artist: "Kinjal Dave", duration: 210, yt: "NpiD70ZrZTc", sp: "6okl6K7GqLehjY1my9CmdQ", cover: "https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e02d4b28a2976a78c40b541581a" },
  { title: "Shubhaarambh", artist: "Amit Trivedi, Shruti Pathak, Divya Kumar", duration: 235, yt: "22MO_iJIQoM", sp: "6qGCJLF0V7SuHTOOGUcDsv", cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e026a942b2b8ec9c67ef5512287" },
  { title: "Radha Govaldi", artist: "Kushal Chokshi, Aghori Muzik", duration: 134, yt: "LXl-YftHl2o", sp: "6PSKNHOzDE6bxziD39xuM2", cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e022f4f3d8eca95406ba178ac97" },
  { title: "Moti Veraana", artist: "Amit Trivedi, Osman Mir", duration: 262, yt: "fjQRohT_LFw", sp: "4RQ3C4OojJOeMCNvSGv1lh", cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e0215ab0fe8e58556c9a92c3091" },
  { title: "Manda Lidha Mohi Raj", artist: "Umesh Barot, Ishani Dave", duration: 159, yt: "wGnk0RXsduc", sp: "4tkSOLSQ4vXFX6pY1IUaAG", cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02a5a64527601aa49f27ce7b09" },
  { title: "Mithe Ras Se Bharyo Radha Rani Lage", artist: "The Bundeli Artists", duration: 279, yt: "UXhMUNhLBKw", sp: "0KWm6exF0fgPpttj3bcDl8", cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02aa181ae10823dea727ae41b4" },
  { title: "Bewafa Tane Dur Thi Salam", artist: "Jignesh Barot", duration: 317, yt: "hhjdAIbH1B4", sp: "26bdquw4QHwhjTCy03Pnjj", cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02d44ef4ad41210dd9d67390c2" },
  { title: "Gomda Nu Dil", artist: "Parth Chaudhary", duration: 359, yt: "WHqnmHz6HM4", sp: "3I7XrYLQ59N8I9qNczwBa6", cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e022178873314380b3ff194e734" },
  { title: "Bairu Gayu Piyar", artist: "Rakesh Barot, Mayur Nadiya", duration: 331, yt: "VPtI16Th_tU", sp: "1uEaJ7JnBLFEuGh4CKYvRN", cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e025a578bc7f02b46c6fe73e249" },
  { title: "Indhana Winva", artist: "Falguni Pathak", duration: 259, yt: "RaNBF1qs8J8", sp: "097Y4Mp9rG9T5knKR3Ma4K", cover: "https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e0210f47716e90c698dd08ec002" },
  { title: "Maine Payal Hai Chhankai", artist: "Falguni Pathak", duration: 274, yt: "0tjVtYtZ384", sp: "0R68zHkywV8BFDFfCAcdrW", cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e0210f47716e90c698dd08ec002" },
  { title: "Khajuri Taro Zarmariyado", artist: "Jignesh Kaviraj", duration: 192, yt: "qH1bbcr7G_I", sp: "71pOx5Bvuk83kqeT0YOyJj", cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02326373bb2671196678a532c2" },
  { title: "Khajuri Neh Kevo Madhav Ne Game Aevo", artist: "Shailesh Vaghela", duration: 323, yt: "ANw1o5EUsaw", sp: "64Pz0vVCAqnGsiSR7zpo53", cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e027e89e8b5711a894013a132a7" },
  { title: "Maar To Mele", artist: "Ishani Dave", duration: 183, yt: "zYernfk33us", sp: "5saUwMKLhbl8M1otV2tdgk", cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02e4def9b5c46e3e0190aa4dae" },
  { title: "Mevadna Maharajane Khamma Re Khamma", artist: "Hemant Chauhan", duration: 189, yt: "B8nK5SIvGCU", sp: "6jcy2dq6C07utJUIjiDUSo", cover: "https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e020c778756e88a89f5d2983c78" },
  { title: "Radha Ne Kaan Kare Vaat", artist: "Aditya Gadhvi, Mir Desai", duration: 245, yt: "yw2kJEqHf88", sp: "7aRUxSZzbBksqgrqd3Xfca", cover: "https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e02b4348ce501ce8dbd742f204b" },
  { title: "Maa Tara Ashirvad", artist: "Geeta Rabari, Mayur Nadiya", duration: 334, yt: "Lhlo4T31TTw", sp: "6bGlDsbWPBL1ZsYWwqjm1b", cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02653025a065f34a6ad79d3648" },
  { title: "Radhe Radhe Govinda", artist: "Aishwarya Majmudar, Maulik Mehta", duration: 162, yt: "nUOz5TnjUfk", sp: "0YaRuFFB7P7ouoIlakibuQ", cover: "https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e02cf23ad965c311e5d5c6c83c8" },
  { title: "Tari Madh Mithi Madh Mithi Vaate", artist: "Jigardan Gadhavi", duration: 124, yt: "Lk-D-Bt9FIg", sp: "6k0xnvHw4ZUZZDmITYkmPR", cover: "https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e023383f9ec5f32586efca993a6" },
  { title: "Gori Radha Ne Kado Kaan", artist: "Divya Kumar", duration: 308, yt: "jRwpLmJZo94", sp: "6enPH64EXsVsELLhLJSchj", cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e025deefaacb3c4dbcf82555a75" },
  { title: "Garba Ni Ramzat", artist: "Pooja Kalyani, Hariom Gadhvi", duration: 399, yt: "55KgOAIQGQk", sp: "2ojT9RA29YO6WQ6KUr96NG", cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02d237c7222239eb28967f2f76" },
  { title: "Kapda Matching Karva Che", artist: "Kaushik Bharwad, Hina Meer", duration: 366, yt: "BjeN_wZwQMg", sp: "4vsb90UriOwdAAuesUxhqy", cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02ba93c36c0151b7b42e696850" },
];
