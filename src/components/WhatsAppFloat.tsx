"use client";

import { AnimatePresence, m } from "framer-motion";
import { useEffect, useState } from "react";
import { whatsappLink } from "@/config/site";
import { WhatsAppIcon } from "./ui/Icons";
import { EASE } from "./ui/Reveal";

export function WhatsAppFloat() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 520);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <m.a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Agendar avaliação pelo WhatsApp"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="group fixed right-5 bottom-5 z-40 flex size-14 items-center justify-center rounded-full border border-dourado/70 bg-taupe text-creme shadow-[0_10px_30px_-12px_rgba(74,63,53,0.55)] transition-colors duration-500 hover:bg-[#5E5145] md:right-8 md:bottom-8"
        >
          <WhatsAppIcon size={24} className="transition-transform duration-500 ease-suave group-hover:scale-105" />
        </m.a>
      )}
    </AnimatePresence>
  );
}
