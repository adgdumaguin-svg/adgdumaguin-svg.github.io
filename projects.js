/* =========================================================
   ADAM DUMAGUIN — PORTFOLIO CONTENT
   This is the ONLY file you need to edit to update the site.

   TO ADD A VIDEO:
   1. Upload it to Vimeo. Copy the number at the end of its link
      (vimeo.com/1218647477  ->  "1218647477").
   2. Copy one block below, paste it at the TOP of the list,
      and change the details. Newest first = shows first.
   3. Save. The thumbnail is pulled from Vimeo automatically.

   category: "commercial", "music" or "corporate"
             (add a new one in CATEGORIES below if you need it)
   featured: true  -> shows as the big full-width tile
   role / director / client: optional — leave "" to hide
   thumb: optional — paste your own image link to override
          the Vimeo thumbnail
   ========================================================= */

const SITE = {
  name: "Adam Dumaguin",
  title: "Cinematographer",
  email: "adgdumaguin@gmail.com",
  location: "Manila, Philippines",
  vimeo: "https://vimeo.com/user121046718",
  instagram: "https://www.instagram.com/adam_dmgn/",
  imdb: "https://www.imdb.com/name/nm14216853/",
  bio: [
    "Adam Dumaguin is a Filipino cinematographer and filmmaker focused on visual storytelling across narrative films, commercials, and music videos.",
    "His work explores the relationship between image, movement, and emotion, with a focus on creating visuals that feel intentional, grounded, and cinematic."
  ],
  // Optional: a Vimeo ID for a showreel. Leave "" to use the first featured project.
  reel: ""
};

const CATEGORIES = [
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
    title: "Sprinto Summer",
    vimeo: "1218780322",
    category: "commercial",
    year: "2026",
    client: "Sprinto",
    role: "",
    director: ""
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
