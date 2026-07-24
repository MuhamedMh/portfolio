export type ProjectCategory =
  | "Brand Identity"
  | "Logo Design"
  | "Packaging"
  | "UI Design"
  | "Print Design"
  | "Social Media";

export type CaseStudySection =
  | { type: "hero"; image: string }
  | { type: "overview" }
  | { type: "full"; image: string; caption?: string }
  | { type: "two-col"; images: [string, string] }
  | { type: "three-col"; images: [string, string, string] }
  | { type: "portrait"; image: string }
  | { type: "landscape"; image: string }
  | { type: "typography" }
  | { type: "colors" }
  | { type: "text"; title: string; content: string }
  | { type: "applications"; image: string }
  | { type: "masonry"; images: string[] };

export interface ColorSwatch {
  hex: string;
  name: string;
}

export interface TypographySpec {
  name: string;
  role: string;
}

export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory;
  year: number;
  client: string;
  services: string[];
  overview: string;
  challenge: string;
  solution: string;
  typography: TypographySpec[];
  colors: ColorSwatch[];
  cover: string;
  images: string[];
  sections: CaseStudySection[];
  featured?: boolean;
}
