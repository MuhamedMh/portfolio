import { HeroSection } from "@/components/home/HeroSection";
import { FeaturedProjects } from "@/components/projects/ProjectCard";
import { ServicesSection } from "@/components/home/ServicesSection";
import { ContactSection } from "@/components/home/ContactSection";
import { projects } from "@/data/projects";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedProjects projects={projects} />
      <ServicesSection />
      <ContactSection />
    </>
  );
}
