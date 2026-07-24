"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { aboutData } from "@/data/about";
import { placeToTheme, TravelCardOverlay } from "@/components/about/TravelCardOverlay";

export function TravelJourney() {
  const { travel } = aboutData;

  return (
    <section className="section-padding border-t border-border bg-background relative overflow-hidden">
      <div
        aria-hidden
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[min(90vw,900px)] h-[min(50vh,420px)] pointer-events-none section-glow opacity-80"
      />

      <div className="container-wide relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 mb-14 md:mb-20">
          <Reveal className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-6">
              <span className="h-px w-8 bg-foreground/25" aria-hidden />
              <p className="text-xs tracking-[0.3em] uppercase text-muted">{travel.label}</p>
            </div>
            <h2 className="text-serif-display text-4xl md:text-5xl lg:text-6xl text-foreground leading-[1.05] mb-5">
              {travel.title}
            </h2>
            <p className="text-display text-base md:text-lg text-foreground/75 leading-relaxed max-w-xl">
              {travel.subtitle}
            </p>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5 flex lg:items-end">
            <p className="text-display text-base md:text-[1.05rem] text-foreground/85 leading-[1.75] max-w-md lg:ml-auto font-normal">
              {travel.description}
            </p>
          </Reveal>
        </div>

        <div className="relative">
          <p
            aria-hidden
            className="hidden xl:block absolute -left-2 top-1/2 -translate-y-1/2 -rotate-90 origin-center text-[10px] tracking-[0.45em] uppercase text-muted/60 whitespace-nowrap"
          >
            {travel.sidebar}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
            {travel.places.map((item, i) => (
              <Reveal key={item.place} delay={i * 0.06}>
                <article className="group relative overflow-hidden rounded-2xl md:rounded-3xl bg-surface ring-1 ring-border shadow-[0_12px_40px_-20px_rgba(26,34,56,0.18)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_50px_-18px_rgba(26,34,56,0.22)]">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-2xl md:rounded-3xl">
                    <Image
                      src={item.image}
                      alt={`${item.place}, ${item.year}`}
                      fill
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-[46%] bg-gradient-to-t from-foreground/88 via-foreground/35 to-transparent z-[2]" />
                    <TravelCardOverlay
                      theme={placeToTheme(item.place)}
                      index={i}
                      year={item.year}
                    />
                    <div className="absolute inset-x-0 bottom-0 z-[4] flex items-end justify-between gap-4 p-5 md:p-6">
                      <div>
                        <p className="text-display text-lg md:text-xl font-medium text-background">
                          {item.place}
                        </p>
                        <p className="text-sm text-background/70 tabular-nums mt-0.5">{item.year}</p>
                      </div>
                      <span className="flex items-center justify-center w-9 h-9 rounded-full border border-background/30 text-background/80 transition-colors duration-300 group-hover:bg-background/10 group-hover:text-background">
                        <ArrowRight size={15} strokeWidth={1.5} />
                      </span>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
