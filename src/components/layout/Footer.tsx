"use client";

import { motion } from "framer-motion";
import { InstagramIcon, WhatsAppIcon } from "@/components/ui/SocialIcons";
import { contactInfo } from "@/data/services";

const socialLinks = [
  { href: contactInfo.social.instagram, icon: InstagramIcon, label: "Instagram" },
  { href: contactInfo.social.whatsapp, icon: WhatsAppIcon, label: "WhatsApp" },
];

export function Footer() {
  return (
    <footer className="border-t border-border mt-auto">
      <div className="container-wide py-12 flex flex-col md:flex-row items-center justify-between gap-8">
        <p className="text-xs text-muted tracking-wider">
          © {new Date().getFullYear()} Mohammad Mahamid. All rights reserved.
        </p>

        <div className="flex items-center gap-5">
          {socialLinks.map(({ href, icon: Icon, label }) => (
            <motion.div key={label} whileHover={{ y: -2 }} transition={{ duration: 0.2 }}>
              <a
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                aria-label={label}
                className="text-muted hover:text-foreground transition-colors duration-300"
              >
                <Icon size={18} />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </footer>
  );
}
