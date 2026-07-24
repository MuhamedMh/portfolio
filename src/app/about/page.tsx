import type { Metadata } from "next";
import { AboutContent } from "@/components/about/AboutContent";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Mohammad Mahamid — Graphic Designer and Brand Identity Designer.",
};

export default function AboutPage() {
  return <AboutContent />;
}
