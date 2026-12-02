"use client";

import { AnimatePresence, m } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { FONTE_TITULO, NAV_LINKS, NOME_CURTO, whatsappLink } from "@/config/site";
import { EASE } from "./ui/Reveal";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-700 ease-suave ${
        solid
          ? "bg-creme/85 shadow-[0_1px_0_rgba(74,63,53,0.06),0_8px_24px_-16px_rgba(74,63,53,0.25)] backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-6 md:h-20 md:px-10">
        <a
          href="#inicio"
          className={`flex items-center gap-3 font-display text-taupe ${FONTE_TITULO.logo}`}
          onClick={() => setOpen(false)}
        >
          <Image
            src="/imagens/logo/lm-monograma-taupe.png"
            alt=""
            width={37}
            height={40}
            className="h-[21px] w-auto md:h-[27px]"
          />
          {NOME_CURTO}
        </a>

        <nav aria-label="Navegação principal" className="hidden xl:block">
          <ul className="flex items-center gap-8">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="group relative py-2 text-[0.9rem] text-taupe transition-colors hover:text-taupe"
                >
                  {l.label}
                  <span
                    aria-hidden
                    className="absolute -bottom-0.5 left-0 h-px w-0 bg-dourado transition-[width] duration-500 ease-suave group-hover:w-full"
                  />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-11 items-center rounded-[2px] border border-taupe/60 px-5 text-[0.9rem] font-medium text-taupe transition-colors duration-500 ease-suave hover:border-dourado hover:bg-taupe hover:text-creme sm:inline-flex"
          >
            Agendar avaliação
          </a>
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            className="relative flex size-11 items-center justify-center xl:hidden"
          >
            <span
              aria-hidden
              className={`absolute h-px w-6 bg-taupe transition-transform duration-500 ease-suave ${
                open ? "rotate-45" : "-translate-y-[4px]"
              }`}
            />
            <span
              aria-hidden
              className={`absolute h-px w-6 bg-taupe transition-transform duration-500 ease-suave ${
                open ? "-rotate-45" : "translate-y-[4px]"
              }`}
            />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <m.nav
            id="menu-mobile"
            aria-label="Menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="h-[calc(100svh-4.5rem)] overflow-y-auto bg-creme px-6 pb-10 xl:hidden"
          >
            <span aria-hidden className="block h-px w-full bg-dourado/50" />
            <ul className="mt-6 flex flex-col">
              {NAV_LINKS.map((l, i) => (
                <m.li
                  key={l.href}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: EASE, delay: 0.05 * i + 0.1 }}
                >
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block border-b border-taupe/10 py-4 font-display text-[1.75rem] text-taupe"
                  >
                    {l.label}
                  </a>
                </m.li>
              ))}
            </ul>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="mt-10 flex min-h-12 items-center justify-center rounded-[2px] bg-taupe px-7 text-creme"
            >
              Agendar avaliação
            </a>
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
