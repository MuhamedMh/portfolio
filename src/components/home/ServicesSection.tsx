"use client";

import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";
import { ServiceIcon } from "@/components/home/ServiceIcons";
import { services } from "@/data/services";

export function ServicesSection() {
  return (
    <section className="section-padding bg-surface/50 border-y border-border" id="services">
      <div className="container-wide">
        <Reveal>
          <p className="text-xs tracking-[0.3em] uppercase text-muted mb-4">What I Do</p>
          <h2 className="text-display text-4xl md:text-5xl font-light mb-6">Services</h2>
          <p className="text-editorial text-muted max-w-lg mb-14 md:mb-16">
            Brand design across identity, print, digital, and creative direction.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-5">
          {services.map((service, i) => (
            <Reveal key={service.title} delay={i * 0.05}>
              <motion.article
                className="group relative h-full bg-surface rounded-sm p-7 md:p-8 ring-1 ring-border hover:ring-accent/30 hover:bg-surface/80 transition-all duration-500"
                whileHover={{ y: -4 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                <ServiceIcon icon={service.icon} className="mb-6" />
                <h3 className="text-display text-lg md:text-xl font-light mb-2">{service.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{service.description}</p>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
