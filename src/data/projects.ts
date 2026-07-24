import type { Project } from "@/types/project";

export const projects: Project[] = [
  {
    slug: "cut-film",
    title: "CUT!",
    category: "Brand Identity",
    year: 2026,
    client: "CUT! Film Production Company",
    services: ["Brand Identity", "Logo Design", "Print Design", "Social Media", "Creative Direction"],
    overview:
      "A bold visual identity for CUT! — a film production company built around storytelling, cinematic quality, and creative production. The brand needed to feel energetic, memorable, and instantly recognizable across film sets, digital platforms, and print collateral.",
    challenge:
      "Creating a distinctive mark in the competitive film production space — one that captures the excitement of filmmaking while remaining versatile enough for stationery, merchandise, signage, and social media.",
    solution:
      "A playful yet professional wordmark where the 'C' forms a vintage camera silhouette, the '!' becomes a telescope lens, and a vibrant purple palette unifies every touchpoint — from crew lanyards and tote bags to website and Instagram presence.",
    typography: [
      { name: "Montserrat", role: "Display — Logo & Headlines" },
      { name: "Inter", role: "Body — Collateral & Digital" },
    ],
    colors: [
      { hex: "#5B3FA6", name: "Royal Purple" },
      { hex: "#7E57C2", name: "Violet" },
      { hex: "#B8A6E0", name: "Lavender" },
      { hex: "#F7F6F2", name: "Off White" },
    ],
    cover: "/projects/cut-film/cover.png",
    images: ["/projects/cut-film/cover.png"],
    sections: [
      { type: "hero", image: "/projects/cut-film/cover.png" },
      { type: "overview" },
      { type: "full", image: "/projects/cut-film/cover.png", caption: "Brand identity presentation" },
      { type: "two-col", images: ["/projects/cut-film/cover.png", "/projects/cut-film/cover.png"] },
      { type: "typography" },
      { type: "colors" },
      { type: "full", image: "/projects/cut-film/cover.png", caption: "Stationery & print applications" },
      { type: "three-col", images: ["/projects/cut-film/cover.png", "/projects/cut-film/cover.png", "/projects/cut-film/cover.png"] },
      { type: "applications", image: "/projects/cut-film/cover.png" },
      { type: "landscape", image: "/projects/cut-film/cover.png" },
    ],
  },
  {
    slug: "ceramic",
    title: "Ceramic",
    category: "Brand Identity",
    year: 2026,
    client: "Ceramic — سيراميك",
    services: ["Brand Identity", "Logo Design", "Packaging Design", "Print Design", "Creative Direction"],
    overview:
      "A warm, artisanal brand identity for Ceramic — a pottery and ceramics studio celebrating handcrafted tradition. The visual system draws from earth tones, natural textures, and the quiet beauty of clay to create a brand that feels timeless and tactile.",
    challenge:
      "Balancing modern minimalism with the organic, handmade character of ceramic craft — creating an identity that appeals to contemporary customers while honoring traditional pottery heritage.",
    solution:
      "A refined jug silhouette mark paired with elegant Arabic and Latin typography, anchored by an earthy ochre and charcoal palette. The identity extends naturally across mugs, aprons, packaging, signage, and lifestyle photography.",
    typography: [
      { name: "Noto Sans Arabic", role: "Display — Arabic Wordmark" },
      { name: "Inter", role: "Body — Latin & Collateral" },
    ],
    colors: [
      { hex: "#C4A265", name: "Ochre" },
      { hex: "#D4C4B0", name: "Clay" },
      { hex: "#3B3B3B", name: "Charcoal" },
      { hex: "#F7F6F2", name: "Off White" },
    ],
    cover: "/projects/ceramic/cover.png",
    images: ["/projects/ceramic/cover.png"],
    sections: [
      { type: "hero", image: "/projects/ceramic/cover.png" },
      { type: "overview" },
      { type: "full", image: "/projects/ceramic/cover.png", caption: "Brand identity presentation" },
      { type: "two-col", images: ["/projects/ceramic/cover.png", "/projects/ceramic/cover.png"] },
      { type: "typography" },
      { type: "colors" },
      { type: "portrait", image: "/projects/ceramic/cover.png" },
      { type: "masonry", images: ["/projects/ceramic/cover.png", "/projects/ceramic/cover.png", "/projects/ceramic/cover.png"] },
      { type: "applications", image: "/projects/ceramic/cover.png" },
      { type: "landscape", image: "/projects/ceramic/cover.png" },
    ],
  },
  {
    slug: "adidas-mexican",
    title: "Adidas Goes Mexican",
    category: "Brand Identity",
    year: 2026,
    client: "Adidas — Concept Campaign",
    services: ["Brand Identity", "Logo Design", "Packaging Design", "Print Design", "Creative Direction"],
    overview:
      "A bold conceptual brand fusion reimagining Adidas through the vibrant lens of Mexican culture. The project explores how a global sports icon could embrace local heritage — combining athletic energy with the warmth, color, and spirit of Mexican cuisine and tradition.",
    challenge:
      "Merging two distinct visual worlds — Adidas's minimalist athletic heritage and the rich, expressive aesthetics of Mexican culture — without losing the integrity of either brand.",
    solution:
      "A dynamic logo combining the iconic Adidas wordmark with a taco-inspired arch and Mexican flag colors, supported by an energetic orange and green palette. The identity comes alive across restaurant interiors, delivery branding, apparel, packaging, and environmental graphics.",
    typography: [
      { name: "Adidas FG", role: "Display — Brand Wordmark" },
      { name: "Bebas Neue", role: "Headlines — Campaign Copy" },
    ],
    colors: [
      { hex: "#2D6A4F", name: "Forest Green" },
      { hex: "#F77F00", name: "Vibrant Orange" },
      { hex: "#D62828", name: "Flag Red" },
      { hex: "#1A1A1A", name: "Charcoal" },
    ],
    cover: "/projects/adidas-mexican/cover.png",
    images: ["/projects/adidas-mexican/cover.png"],
    sections: [
      { type: "hero", image: "/projects/adidas-mexican/cover.png" },
      { type: "overview" },
      { type: "full", image: "/projects/adidas-mexican/cover.png", caption: "Brand identity presentation" },
      { type: "three-col", images: ["/projects/adidas-mexican/cover.png", "/projects/adidas-mexican/cover.png", "/projects/adidas-mexican/cover.png"] },
      { type: "typography" },
      { type: "colors" },
      { type: "landscape", image: "/projects/adidas-mexican/cover.png" },
      { type: "two-col", images: ["/projects/adidas-mexican/cover.png", "/projects/adidas-mexican/cover.png"] },
      { type: "applications", image: "/projects/adidas-mexican/cover.png" },
      { type: "full", image: "/projects/adidas-mexican/cover.png", caption: "Restaurant & delivery applications" },
    ],
  },
  {
    slug: "green-tech",
    title: "Green Tech",
    category: "Brand Identity",
    year: 2026,
    client: "Green Tech — Eco-Friendly Startup",
    services: ["Brand Identity", "Logo Design", "UI Design", "Print Design", "Creative Direction"],
    overview:
      "A complete brand identity and digital product design for Green Tech — an eco-friendly startup empowering users to track sustainable actions and reduce their carbon footprint. The project spans logo design, mobile app UI, web dashboard, and marketing collateral.",
    challenge:
      "Creating a tech brand that feels innovative and trustworthy while communicating environmental responsibility — avoiding clichéd green imagery in favor of a fresh, modern aesthetic.",
    solution:
      "A geometric leaf-inspired mark with purple and teal gradients, paired with a clean UI system featuring gamified eco-tracking, community challenges, and data visualization. The identity extends across app interfaces, billboards, brochures, and physical merchandise.",
    typography: [
      { name: "Inter", role: "Primary — UI & Body" },
      { name: "Space Grotesk", role: "Display — Headlines & Logo" },
    ],
    colors: [
      { hex: "#6B4FA0", name: "Purple" },
      { hex: "#2EC4B6", name: "Teal" },
      { hex: "#4CC9F0", name: "Sky Blue" },
      { hex: "#1A1F36", name: "Navy" },
    ],
    cover: "/projects/green-tech/cover.png",
    images: ["/projects/green-tech/cover.png"],
    sections: [
      { type: "hero", image: "/projects/green-tech/cover.png" },
      { type: "overview" },
      { type: "full", image: "/projects/green-tech/cover.png", caption: "Brand identity & UI presentation" },
      { type: "two-col", images: ["/projects/green-tech/cover.png", "/projects/green-tech/cover.png"] },
      { type: "typography" },
      { type: "colors" },
      { type: "three-col", images: ["/projects/green-tech/cover.png", "/projects/green-tech/cover.png", "/projects/green-tech/cover.png"] },
      { type: "applications", image: "/projects/green-tech/cover.png" },
      { type: "landscape", image: "/projects/green-tech/cover.png" },
      { type: "full", image: "/projects/green-tech/cover.png", caption: "Mobile app & web dashboard" },
    ],
  },
  {
    slug: "nomadix",
    title: "Nomadix",
    category: "Brand Identity",
    year: 2026,
    client: "Nomadix — Bags & Luggage",
    services: ["Brand Identity", "Logo Design", "Packaging Design", "Print Design", "Creative Direction"],
    overview:
      "A refined monochromatic brand identity for Nomadix — a premium bags and luggage company built on the philosophy of carrying more and going further. The visual system spans school bags, work bags, and travel luggage with a unified, minimalist aesthetic.",
    challenge:
      "Creating a distinctive identity in the competitive luggage market using only black and white — standing out through typography, geometry, and meticulous attention to detail rather than color.",
    solution:
      "A bold geometric wordmark with a stylized 'X', supported by clean iconography for three product lines. The identity extends seamlessly across product photography, packaging, hangtags, retail signage, and promotional banners with the tagline 'Carry More. Go Further.'",
    typography: [
      { name: "Space Grotesk", role: "Display — Logo & Headlines" },
      { name: "Inter", role: "Body — Tags & Collateral" },
    ],
    colors: [
      { hex: "#FFFFFF", name: "White" },
      { hex: "#B0B0B0", name: "Light Gray" },
      { hex: "#4A4A4A", name: "Dark Gray" },
      { hex: "#000000", name: "Black" },
    ],
    cover: "/projects/nomadix/cover.png",
    images: ["/projects/nomadix/cover.png"],
    sections: [
      { type: "hero", image: "/projects/nomadix/cover.png" },
      { type: "overview" },
      { type: "full", image: "/projects/nomadix/cover.png", caption: "Brand identity presentation" },
      { type: "two-col", images: ["/projects/nomadix/cover.png", "/projects/nomadix/cover.png"] },
      { type: "typography" },
      { type: "colors" },
      { type: "three-col", images: ["/projects/nomadix/cover.png", "/projects/nomadix/cover.png", "/projects/nomadix/cover.png"] },
      { type: "applications", image: "/projects/nomadix/cover.png" },
      { type: "landscape", image: "/projects/nomadix/cover.png" },
      { type: "full", image: "/projects/nomadix/cover.png", caption: "Retail & packaging applications" },
    ],
  },
  {
    slug: "gate360",
    title: "GATE360",
    category: "Brand Identity",
    year: 2026,
    client: "GATE360 Travel Agency",
    services: ["Brand Identity", "Logo Design", "UI Design", "Print Design", "Creative Direction"],
    overview:
      "A comprehensive brand identity for GATE360 — a modern travel agency built on trust, expertise, and seamless booking experiences. The visual system combines professional navy and energetic yellow to communicate reliability and adventure in equal measure.",
    challenge:
      "Standing out in the crowded travel industry with a brand that feels both trustworthy for corporate clients and exciting for leisure travelers — while working across airport signage, mobile apps, and print collateral.",
    solution:
      "A dynamic logo pairing an upward-flying airplane with a bold GATE360 wordmark in a navy-and-yellow split block. The identity extends across a mobile booking app, airport wayfinding, luggage tags, business cards, and promotional campaigns with the tagline 'Your Journey. Our Destination.'",
    typography: [
      { name: "Inter", role: "Primary — UI & Body" },
      { name: "Space Grotesk", role: "Display — Logo & Headlines" },
    ],
    colors: [
      { hex: "#1B2A4A", name: "Navy Blue" },
      { hex: "#F5C518", name: "Bright Yellow" },
      { hex: "#FFFFFF", name: "White" },
      { hex: "#E8E8E8", name: "Light Gray" },
    ],
    cover: "/projects/gate360/cover.png",
    images: ["/projects/gate360/cover.png"],
    sections: [
      { type: "hero", image: "/projects/gate360/cover.png" },
      { type: "overview" },
      { type: "full", image: "/projects/gate360/cover.png", caption: "Brand identity presentation" },
      { type: "two-col", images: ["/projects/gate360/cover.png", "/projects/gate360/cover.png"] },
      { type: "typography" },
      { type: "colors" },
      { type: "landscape", image: "/projects/gate360/cover.png" },
      { type: "three-col", images: ["/projects/gate360/cover.png", "/projects/gate360/cover.png", "/projects/gate360/cover.png"] },
      { type: "applications", image: "/projects/gate360/cover.png" },
      { type: "full", image: "/projects/gate360/cover.png", caption: "Mobile app & travel collateral" },
    ],
  },
  {
    slug: "creative",
    title: "Creative",
    category: "Brand Identity",
    year: 2026,
    client: "Creative Design Studio",
    services: ["Logo Design", "Brand Identity", "Print Design", "Social Media", "Creative Direction"],
    overview:
      "A playful and expressive wordmark for Creative — a design studio that builds brands that inspire. Each letter in the logo tells a story through unique decorative elements, creating a mark that is as creative as the work it represents.",
    challenge:
      "Designing a logotype where every letter feels distinct and memorable while maintaining cohesion as a single word — balancing playfulness with professional credibility.",
    solution:
      "A custom letter-by-letter wordmark featuring brush-stroke textures, knot patterns, mountain peaks, anchor icons, and pen nib details — all unified by a navy and orange palette. The identity extends across stationery, merchandise, signage, ID badges, and social media.",
    typography: [
      { name: "Custom Wordmark", role: "Display — Logo" },
      { name: "Inter", role: "Body — Collateral & Digital" },
    ],
    colors: [
      { hex: "#1B2A4A", name: "Navy Blue" },
      { hex: "#F77F00", name: "Vibrant Orange" },
      { hex: "#FFFFFF", name: "White" },
      { hex: "#F7F6F2", name: "Off White" },
    ],
    cover: "/projects/creative/cover.png",
    images: ["/projects/creative/cover.png"],
    sections: [
      { type: "hero", image: "/projects/creative/cover.png" },
      { type: "overview" },
      { type: "full", image: "/projects/creative/cover.png", caption: "Logo design & brand presentation" },
      { type: "portrait", image: "/projects/creative/cover.png" },
      { type: "two-col", images: ["/projects/creative/cover.png", "/projects/creative/cover.png"] },
      { type: "typography" },
      { type: "colors" },
      { type: "masonry", images: ["/projects/creative/cover.png", "/projects/creative/cover.png", "/projects/creative/cover.png"] },
      { type: "applications", image: "/projects/creative/cover.png" },
      { type: "landscape", image: "/projects/creative/cover.png" },
    ],
  },
  {
    slug: "studio-cream",
    title: "Studio Cream",
    category: "Brand Identity",
    year: 2026,
    client: "Studio Cream — Ice Cream Shop",
    services: ["Brand Identity", "Logo Design", "Packaging Design", "Print Design", "Creative Direction"],
    overview:
      "A playful and appetizing brand identity for Studio Cream — an artisan ice cream shop celebrating bold flavors and joyful experiences. The visual system uses melting typography and a signature wave pattern to create a brand that feels as delightful as the product itself.",
    challenge:
      "Creating an identity that captures the fun, indulgent nature of ice cream while feeling modern and cohesive enough to work across packaging, signage, menus, and interior design.",
    solution:
      "A custom 'Cream' wordmark with melting chocolate and strawberry drip effects, paired with a clean 'STUDIO' sub-brand. A green-and-pink wave pattern unifies every touchpoint — from cups and tubs to shopping bags, cone sleeves, and the shop interior.",
    typography: [
      { name: "Rounded Mplus", role: "Display — Studio Wordmark" },
      { name: "Custom Script", role: "Display — Cream Logotype" },
    ],
    colors: [
      { hex: "#4A2C2A", name: "Chocolate" },
      { hex: "#E8789A", name: "Strawberry" },
      { hex: "#7A9E7E", name: "Pistachio" },
      { hex: "#F5EDE0", name: "Cream" },
    ],
    cover: "/projects/studio-cream/cover.png",
    images: ["/projects/studio-cream/cover.png"],
    sections: [
      { type: "hero", image: "/projects/studio-cream/cover.png" },
      { type: "overview" },
      { type: "full", image: "/projects/studio-cream/cover.png", caption: "Brand identity presentation" },
      { type: "two-col", images: ["/projects/studio-cream/cover.png", "/projects/studio-cream/cover.png"] },
      { type: "colors" },
      { type: "typography" },
      { type: "three-col", images: ["/projects/studio-cream/cover.png", "/projects/studio-cream/cover.png", "/projects/studio-cream/cover.png"] },
      { type: "applications", image: "/projects/studio-cream/cover.png" },
      { type: "landscape", image: "/projects/studio-cream/cover.png" },
    ],
  },
  {
    slug: "tiny-toys",
    title: "Tiny Toys",
    category: "Brand Identity",
    year: 2026,
    client: "Tiny Toys — Kids Brand",
    services: ["Brand Identity", "Logo Design", "Packaging Design", "Print Design", "Social Media"],
    overview:
      "A joyful and playful brand identity for Tiny Toys — a children's toy brand built on the philosophy of play, learn, and grow. The visual system uses hand-drawn illustrations, rounded typography, and a vibrant color palette to create a brand that feels warm, friendly, and full of wonder.",
    challenge:
      "Designing an identity that appeals to both children and parents — capturing the magic of play while communicating trust, quality, and educational value.",
    solution:
      "A charming hand-drawn boy mascot within a textured yellow circle, paired with playful hand-lettered typography in purple and blue. The identity extends across packaging, store interiors, social media, merchandise, and stationery with consistent playful iconography.",
    typography: [
      { name: "Custom Hand-Lettered", role: "Display — Logo & Headlines" },
      { name: "Nunito", role: "Body — Tags & Collateral" },
    ],
    colors: [
      { hex: "#5B3FA6", name: "Deep Purple" },
      { hex: "#E8B923", name: "Mustard Yellow" },
      { hex: "#5BA4CF", name: "Sky Blue" },
      { hex: "#E05A5A", name: "Coral Red" },
    ],
    cover: "/projects/tiny-toys/cover.png",
    images: ["/projects/tiny-toys/cover.png"],
    sections: [
      { type: "hero", image: "/projects/tiny-toys/cover.png" },
      { type: "overview" },
      { type: "full", image: "/projects/tiny-toys/cover.png", caption: "Brand identity presentation" },
      { type: "portrait", image: "/projects/tiny-toys/cover.png" },
      { type: "two-col", images: ["/projects/tiny-toys/cover.png", "/projects/tiny-toys/cover.png"] },
      { type: "colors" },
      { type: "typography" },
      { type: "masonry", images: ["/projects/tiny-toys/cover.png", "/projects/tiny-toys/cover.png", "/projects/tiny-toys/cover.png"] },
      { type: "applications", image: "/projects/tiny-toys/cover.png" },
      { type: "landscape", image: "/projects/tiny-toys/cover.png" },
    ],
  },
  {
    slug: "marsah",
    title: "Marsah",
    category: "Brand Identity",
    year: 2026,
    client: "Marsah — مرساة",
    services: ["Brand Identity", "Logo Design", "Print Design", "Packaging Design", "Creative Direction"],
    overview:
      "A refined maritime brand identity for Marsah (مرساة) — a cruise and hospitality company anchored in elegance and adventure. The visual system draws from flowing ocean waves, nautical heritage, and Arabic typography to create a brand that feels both luxurious and approachable.",
    challenge:
      "Balancing Arabic calligraphic tradition with modern maritime aesthetics — creating an identity that works across cruise ships, hospitality interiors, signage, and bilingual wayfinding systems.",
    solution:
      "A stylized yacht illustration with flowing blue and purple lines, paired with bold rounded Arabic typography. Wave patterns unify every touchpoint — from ship hull branding and captain's apparel to interior lounge design, key cards, and directional signage.",
    typography: [
      { name: "Custom Arabic", role: "Display — مرساة Wordmark" },
      { name: "Inter", role: "Body — Bilingual Collateral" },
    ],
    colors: [
      { hex: "#1B3A5C", name: "Deep Blue" },
      { hex: "#6B4FA0", name: "Purple" },
      { hex: "#5BA4CF", name: "Light Blue" },
      { hex: "#E8E8E8", name: "Light Gray" },
    ],
    cover: "/projects/marsah/cover.png",
    images: ["/projects/marsah/cover.png"],
    sections: [
      { type: "hero", image: "/projects/marsah/cover.png" },
      { type: "overview" },
      { type: "full", image: "/projects/marsah/cover.png", caption: "Brand identity presentation" },
      { type: "landscape", image: "/projects/marsah/cover.png" },
      { type: "two-col", images: ["/projects/marsah/cover.png", "/projects/marsah/cover.png"] },
      { type: "typography" },
      { type: "colors" },
      { type: "three-col", images: ["/projects/marsah/cover.png", "/projects/marsah/cover.png", "/projects/marsah/cover.png"] },
      { type: "applications", image: "/projects/marsah/cover.png" },
      { type: "full", image: "/projects/marsah/cover.png", caption: "Maritime & hospitality applications" },
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string) {
  const index = projects.findIndex((p) => p.slug === slug);
  return {
    prev: index > 0 ? projects[index - 1] : null,
    next: index < projects.length - 1 ? projects[index + 1] : null,
  };
}

export function getAllProjectImages(project: Project): string[] {
  const sectionImages = project.sections.flatMap((s) => {
    if ("image" in s && s.image) return [s.image];
    if ("images" in s && s.images) return s.images;
    return [];
  });
  return [...new Set([project.cover, ...sectionImages])];
}
