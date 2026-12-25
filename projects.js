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
