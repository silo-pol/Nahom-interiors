import { images } from "./assets/images.js";

// ── Edit everything about the business here ──────────────────────────────
export const business = {
  name: "Nahom Interiors",
  tagline: "Interior Design & Finishing Studio",
  city: "Addis Ababa, Ethiopia",
  phoneDisplay: "+251 910 580 746",
  phoneHref: "tel:+251910580746",
  whatsapp: "251910580746",
  instagram: "https://www.instagram.com/nahom_na",
  instagramHandle: "@nahom_na",
  tiktok: "https://www.tiktok.com/@nahomaddis14",
  tiktokHandle: "@nahomaddis14",
  hours: "Mon – Sat · 8:30 AM – 6:00 PM",
  // Replace these with Nahom's real numbers when ready.
  stats: [
    { value: 9, suffix: "", label: "Design concepts showcased" },
    { value: 6, suffix: "", label: "Core services, end to end" },
    { value: 4, suffix: "", label: "Stages from idea to finish" },
    { value: 100, suffix: "%", label: "Turnkey — design to handover" },
  ],
};

export const waLink = (text) =>
  `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(text)}`;

export const services = [
  { n: "01", title: "Interior Design", body: "Full concept design for homes, offices and hospitality spaces — layout, colour, lighting and furniture composed as one calm, coherent whole." },
  { n: "02", title: "Space Planning", body: "Every metre earns its place. We plan flow, storage and sight-lines first, so the finished room works as beautifully as it looks." },
  { n: "03", title: "Custom Furniture", body: "Wardrobes, shelving, beds and joinery designed for your exact walls and built to last — like the illuminated wardrobe walls in our portfolio." },
  { n: "04", title: "Material Selection", body: "Wood, stone, fabric and finish palettes chosen together, in real light, so tones stay warm and consistent from room to room." },
  { n: "05", title: "High-end Finishing", body: "The details people feel: shadow gaps, concealed lighting, aligned grain, clean edges. Finishing is where a space becomes premium." },
  { n: "06", title: "Renovation & Fit-out", body: "Turnkey renovation and fit-out managed end to end — one team, one schedule, one point of responsibility until handover." },
];

export const process = [
  { n: "01", title: "Discover", body: "We walk your space, listen to how you live or work, and agree the brief, budget band and timeline before anything is drawn." },
  { n: "02", title: "Design", body: "Concepts, layouts and realistic 3D views of your actual rooms, so you approve the space before a single wall is touched." },
  { n: "03", title: "Build", body: "Custom furniture, finishing and fit-out executed by our team, with progress shared at every stage." },
  { n: "04", title: "Finish", body: "Styling, lighting scenes and final detailing — then handover of a space that is ready to live in, not just look at." },
];

export const projects = [
  { slug: "modern-villa-exterior", title: "Modern Villa Exterior", category: "Exterior", img: images["villa-exterior"], blurb: "A sculpted white facade with rounded openings, warm wood soffits and layered lighting — architecture that glows after dark.", scope: "Exterior design · Facade · Lighting", palette: "White render · Warm timber · Black steel" },
  { slug: "living-room-lounge", title: "Living & Dining Lounge", category: "Residential", img: images["living-room"], blurb: "Curved sofas in cocoa and cream, ring pendants and a cove-lit ceiling — an open lounge built for gathering.", scope: "Interior design · Furniture · Lighting", palette: "Cocoa · Cream · Bronze" },
  { slug: "master-bedroom-suite", title: "Master Bedroom Suite", category: "Residential", img: images["master-bedroom"], blurb: "A serene suite with ring chandelier, abstract art pairing and a full wardrobe wall behind glass display shelving.", scope: "Interior design · Wardrobe · Finishing", palette: "Taupe · Oak · Soft white" },
  { slug: "bedroom-light-and-curtains", title: "Bedroom in Soft Light", category: "Residential", img: images["bedroom-curtains"], blurb: "Sheer curtains, timber blinds and warm neutrals — the same suite composed around morning light.", scope: "Interior design · Window treatment", palette: "Sand · Linen · Walnut" },
  { slug: "kids-bedroom", title: "Kids' Bedroom", category: "Residential", img: images["kids-bedroom"], blurb: "Terracotta panelling, a cloud light and an astronaut watching over the bed — playful, but composed like the rest of the home.", scope: "Interior design · Custom furniture", palette: "Terracotta · Cream · Oak" },
  { slug: "wardrobe-wall", title: "Illuminated Wardrobe Wall", category: "Custom Furniture", img: images["wardrobe-wall"], blurb: "Floor-to-ceiling wardrobes flanked by back-lit oak shelving — storage that reads as architecture.", scope: "Custom furniture · Lighting", palette: "Matte cream · Oak · Black" },
  { slug: "display-shelving", title: "Display Shelving Detail", category: "Custom Furniture", img: images["wardrobe-detail"], blurb: "Glass-fronted display niches with warm internal lighting, woven bags and art books — the finishing details up close.", scope: "Custom furniture · Styling", palette: "Oak · Bronze light · Cream" },
  { slug: "bathroom-retreat", title: "Bathroom Retreat", category: "Residential", img: images["bathroom"], blurb: "Large-format beige stone, matte black fittings and a wall-hung suite — a bathroom that feels like a hotel spa.", scope: "Renovation · Finishing", palette: "Beige stone · Matte black · Marble" },
  { slug: "facade-garden-detail", title: "Facade & Garden Detail", category: "Exterior", img: images["facade-detail"], blurb: "Stone cladding, trailing greenery and a shaded terrace — the soft edge between house and garden.", scope: "Exterior design · Landscape edge", palette: "Stone · Cream render · Green" },
];

export const articles = [
  {
    slug: "quiet-luxury-at-home",
    title: "The Art of Quiet Luxury at Home",
    category: "Design Notes",
    read: "4 min read",
    img: images["master-bedroom"],
    excerpt: "Why the most expensive-feeling rooms are usually the calmest — and how warm neutrals, concealed light and honest materials do the work.",
    body: [
      "Quiet luxury is not a style you buy; it is restraint you practise. The rooms that feel most premium in our portfolio share the same discipline: a tight palette of warm neutrals, materials that are what they appear to be, and lighting that is felt rather than seen.",
      "Start with the palette. Cream, taupe, cocoa and oak can carry an entire home if their undertones agree. When every surface is chosen in the same warm family, the eye relaxes — and relaxation reads as luxury.",
      "Then hide the light source. Cove ceilings, back-lit shelving and ring pendants wash walls instead of glaring from them. A room lit in layers — ambient, task, accent — feels designed at every hour.",
      "Finally, spend on touchpoints: wardrobe handles, door edges, the alignment of a shadow gap. Guests may never name these details, but they always feel them.",
    ],
  },
  {
    slug: "choosing-materials-that-last",
    title: "Choosing Materials That Age Gracefully",
    category: "Materials",
    read: "5 min read",
    img: images["wardrobe-detail"],
    excerpt: "Wood grain, stone veining, fabric weave — how to pick finishes that still look intentional five years from now.",
    body: [
      "Trends date quickly; materials date slowly. A wardrobe wall in matte cream and oak will look current long after a high-gloss colour of the year has faded from fashion.",
      "We select materials as a family, not as individuals. Bring samples together in the actual room, in morning and evening light, and check that undertones stay friendly. One cold grey can make every warm surface around it look dirty.",
      "For high-touch surfaces — kitchen fronts, wardrobe doors, bathroom stone — favour finishes that hide fingerprints and forgive water. Matte and honed beats polished and precious in a lived-in home.",
      "And always ask how a material is repaired. A finish that can be refinished locally will outlive a fragile imported one, whatever the brochure says.",
    ],
  },
  {
    slug: "space-planning-first",
    title: "Space Planning Before Shopping",
    category: "Planning",
    read: "4 min read",
    img: images["living-room"],
    excerpt: "The most common interior mistake is buying furniture before planning the room. Here is the order we work in, and why.",
    body: [
      "Most disappointing rooms were not badly decorated — they were badly planned. A beautiful sofa in the wrong place still blocks the door swing, crowds the walkway and turns its back on the light.",
      "We plan in this order: circulation first, then anchor pieces, then storage, then decoration. Walk the routes you take every day and keep them clear. Place the largest furniture where the architecture wants it, not where the delivery team left it.",
      "Storage deserves the same respect as seating. A full-height wardrobe wall, planned early, removes the need for five freestanding pieces later — and reads as architecture instead of clutter.",
      "Only when the plan works do we shop. By then every purchase has a measured home waiting for it, and nothing arrives as a surprise.",
    ],
  },
];

// Listings mirror HAVI's marketplace, reframed honestly: design packages
// clients can commission, price on request, direct contact actions.
export const listings = [
  { id: 1, title: "Full Home Interior Design", category: "Services", img: images["living-room"], location: "Addis Ababa", note: "Concept to handover" },
  { id: 2, title: "Custom Wardrobe Wall", category: "Furniture", img: images["wardrobe-wall"], location: "Addis Ababa", note: "Made to measure" },
  { id: 3, title: "Master Bedroom Makeover", category: "Services", img: images["master-bedroom"], location: "Addis Ababa", note: "Design + finishing" },
  { id: 4, title: "Kids' Room Design", category: "Services", img: images["kids-bedroom"], location: "Addis Ababa", note: "Playful, composed" },
  { id: 5, title: "Bathroom Renovation", category: "Renovation", img: images["bathroom"], location: "Addis Ababa", note: "Stone & matte black" },
  { id: 6, title: "Display Shelving Unit", category: "Furniture", img: images["wardrobe-detail"], location: "Addis Ababa", note: "Back-lit oak" },
  { id: 7, title: "Villa Exterior Design", category: "Exterior", img: images["villa-exterior"], location: "Ethiopia", note: "Facade + lighting" },
  { id: 8, title: "Facade & Terrace Styling", category: "Exterior", img: images["facade-detail"], location: "Ethiopia", note: "Stone & greenery" },
  { id: 9, title: "Turnkey Apartment Fit-out", category: "Renovation", img: images["bedroom-curtains"], location: "Addis Ababa", note: "Move-in ready" },
];

export const meetingTypes = [
  { id: "consultation", title: "Free Consultation", detail: "30-min intro call" },
  { id: "site-visit", title: "Site Visit", detail: "We come to your space" },
  { id: "design-review", title: "Design Review", detail: "Review concepts together" },
  { id: "kickoff", title: "Project Kickoff", detail: "Start the build" },
];

export const timeSlots = ["9:00 AM", "10:30 AM", "12:00 PM", "2:00 PM", "3:30 PM", "5:00 PM"];
