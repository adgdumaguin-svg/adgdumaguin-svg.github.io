/* =========================================================
   ADAM DUMAGUIN — PORTFOLIO CONTENT
   This is the ONLY file you need to edit to update the site.

   TO ADD A VIDEO:
   1. Upload it to Vimeo. Copy the number at the end of its link
      (vimeo.com/1218647477  ->  "1218647477").
      A YouTube video works too: use  youtube: "FdEtX5Mkltw"  (the code
      after watch?v= in its link) in place of vimeo.
      A video file of your own (keep it small, ideally under 20 MB): upload
      it to the repository and use  video: "file.mp4"  plus  thumb: "file.jpg".
      For a video that can't be played on the site (e.g. Facebook), use
      link: "https://..." plus thumb: "image.jpg" (an image uploaded to
      the repository); the tile then opens that page in a new tab.
   2. Copy one block below, paste it at the TOP of the list,
      and change the details. Newest first = shows first.
   3. Save. The thumbnail is pulled from Vimeo automatically.

   category: "narrative", "commercial", "music" or "corporate"
             (add a new one in CATEGORIES below if you need it)
   featured: true  -> shows as the big full-width tile
   role / director / client: optional — leave "" to hide
   note: optional — short line shown on the tile in place of client · year
   thumb: optional — paste your own image link to override
          the Vimeo thumbnail
   ========================================================= */

const SITE = {
  name: "Adam Dumaguin",
  title: "Cinematographer",
  email: "work@adamdumaguin.com",
  location: "Manila, Philippines",
  vimeo: "https://vimeo.com/user121046718",
  instagram: "https://www.instagram.com/adam_dmgn/",
  imdb: "https://www.imdb.com/name/nm14216853/",
  bio: [
    "Adam Dumaguin is a Filipino cinematographer and filmmaker based in Manila, working across narrative film, commercials and music videos.",
    "His work explores the relationship between image, movement and emotion, with a focus on visuals that feel intentional, grounded and cinematic. As director of photography on Only Known to Us (Tayo Lang Ang Nakakaalam), he won Best Cinematography at the 2026 Cinemalaya Independent Film Festival.",
    "A Digital Film graduate of Mapúa University, he also directs and produces. His commercial work includes campaigns for Ralph Lauren, Bear Brand, Bioderm and Dr. Wong's."
  ],
  // Awards and recognition, newest first. Shown under the bio.
  awards: [
    { year: "2026", title: "Best Cinematography, Cinemalaya Independent Film Festival", detail: "Balanghai Trophy · Only Known to Us" },
    { year: "2026", title: "Short Movie of the Year, 42nd Star Awards for Movies", detail: "City's Laundry and Taxes · as Director of Photography" },
    { year: "2025", title: "Nominee, Short Movie Director of the Year", detail: "Star Awards for Movies · Kita Mo 'To?" },
    { year: "2024", title: "Best Screenplay, FAMAS Awards", detail: "Kita Mo 'To?" },
    { year: "2022", title: "Film Ambassador", detail: "Film Development Council of the Philippines" },
    { year: "2021", title: "2nd Place, Best Film, AGBO's No Sleep Till Film Festival (Year 1)", detail: "My House" }
  ],
  // Portrait shown in the About section. To change it, upload a new image to the
  // repository (Add file > Upload files) and put its file name here.
  photo: "portrait.jpg",
  photoCredit: "Photo: Great Image",
  // Optional: a Vimeo ID for a showreel. Leave "" to use the first featured project.
  reel: ""
};

const CATEGORIES = [
  { id: "narrative",  label: "narrative" },
  { id: "commercial", label: "commercials" },
  { id: "music",      label: "music & live" },
  { id: "corporate",  label: "corporate" }
];

const PROJECTS = [
  {
    title: "BINI — Coachella Week 1",
    vimeo: "1218647477",
    category: "music",
    year: "2026",
    client: "BINI",
    role: "",
    director: "",
    featured: true
  },
  {
    title: "Only Known to Us — Trailer",
    youtube: "FdEtX5Mkltw",
    category: "narrative",
    year: "2026",
    client: "",
    role: "Director of Photography",
    director: "David R. Corpuz",
    note: "Cinemalaya 2026 · Best Cinematography",
    featured: true
  },
  {
    title: "City's Laundry and Taxes",
    link: "https://www.facebook.com/reel/1114652654641529",
    thumb: "citys-laundry.jpg",
    category: "narrative",
    year: "2025",
    client: "",
    role: "Director of Photography",
    director: "Diana Galang",
    note: "Short Movie of the Year, Star Awards"
  },
  {
    title: "White Coat x Agatha Wong",
    vimeo: "1218643584",
    category: "commercial",
    year: "2026",
    client: "White Coat",
    role: "",
    director: ""
  },
  {
    title: "Dr. Wong's Sulfur Soap",
    vimeo: "1219129672",
    category: "commercial",
    year: "2026",
    client: "Dr. Wong's",
    role: "",
    director: ""
  },
  {
    title: "Ralph Lauren Romance",
    vimeo: "1218663808",
    category: "commercial",
    year: "2026",
    client: "Ralph Lauren",
    role: "",
    director: ""
  },
  {
    title: "Bear Brand — Project Sure",
    vimeo: "1218663139",
    category: "commercial",
    year: "2026",
    client: "Bear Brand",
    role: "",
    director: "",
    featured: true
  },
  {
    title: "Bioderm — Bida Handa",
    vimeo: "1218645934",
    category: "commercial",
    year: "2026",
    client: "Bioderm",
    role: "",
    director: ""
  },
  {
    title: "Bare n' Bliss — Nadine Lustre",
    video: "bare-n-bliss-nadine.mp4",
    thumb: "bare-n-bliss-nadine.jpg",
    category: "commercial",
    year: "2023",
    client: "Bare n' Bliss",
    role: "Director of Photography",
    director: ""
  },
  {
    title: "Sprinto Summer",
    vimeo: "1218780322",
    category: "commercial",
    year: "2026",
    client: "Sprinto",
    role: "",
    director: ""
  },
  {
    title: "Vien King — Isa Pang Habang Panahon",
    youtube: "3DhZcXK6IA0",
    category: "music",
    year: "2025",
    client: "ABS-CBN Star Music",
    role: "Director of Photography",
    director: "Zchielo Maxine"
  },
  {
    title: "JM Dela Cerna & Marielle Montellano — Paano Ba Ang Magmahal",
    youtube: "Dsi6JMkcpfk",
    category: "music",
    year: "2025",
    client: "ABS-CBN Star Music",
    role: "Director of Photography",
    director: "Benedict Mariategue"
  },
  {
    title: "Maynilad — New Water",
    vimeo: "1218644132",
    category: "corporate",
    year: "2025",
    client: "Maynilad",
    role: "",
    director: ""
  }
];
