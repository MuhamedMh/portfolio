"use client";

import { useState } from "react";
import { Copy, Phone, Check } from "lucide-react";
import { InstagramIcon, WhatsAppIcon } from "@/components/ui/SocialIcons";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { contactInfo } from "@/data/services";

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    await navigator.clipboard.writeText(contactInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="section-padding" id="contact">
      <div className="container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          <Reveal>
            <p className="text-xs tracking-[0.3em] uppercase text-muted mb-4">Get in Touch</p>
            <h2 className="text-display text-4xl md:text-5xl font-light mb-8 leading-tight">
              Got a project in mind?
            </h2>
            <p className="text-editorial text-muted leading-relaxed max-w-md">
              Tell me what you&apos;re working on — a logo, packaging, a full rebrand, or something
              in between. I&apos;d like to hear about it.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="space-y-8">
              <div>
                <p className="text-display text-2xl tracking-wide mb-6">{contactInfo.name}</p>
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="block text-muted hover:text-foreground transition-colors mb-2"
                >
                  {contactInfo.email}
                </a>
                <a
                  href={`tel:${contactInfo.phone.replace(/\s/g, "")}`}
                  className="block text-muted hover:text-foreground transition-colors"
                >
                  {contactInfo.phone}
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-lg">
                <Button onClick={copyEmail} variant="primary" size="md" className="w-full">
                  {copied ? (
                    <span className="flex items-center justify-center gap-2">
                      <Check size={14} /> Copied
                    </span>
                  ) : (
                    <span className="flex items-center justify-center gap-2">
                      <Copy size={14} /> Copy Email
                    </span>
                  )}
                </Button>
                <Button
                  href={`tel:${contactInfo.phone.replace(/\s/g, "")}`}
                  variant="secondary"
                  size="md"
                  className="w-full"
                >
                  <span className="flex items-center justify-center gap-2">
                    <Phone size={14} /> Call Now
                  </span>
                </Button>
                <Button
                  href={contactInfo.social.instagram}
                  variant="secondary"
                  size="md"
                  className="w-full"
                >
                  <span className="flex items-center justify-center gap-2">
                    <InstagramIcon size={14} /> Instagram
                  </span>
                </Button>
                <Button
                  href={contactInfo.social.whatsapp}
                  variant="secondary"
                  size="md"
                  className="w-full"
                >
                  <span className="flex items-center justify-center gap-2">
                    <WhatsAppIcon size={14} /> WhatsApp
                  </span>
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
