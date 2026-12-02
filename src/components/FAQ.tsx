"use client";

import { AnimatePresence, m } from "framer-motion";
import { useId, useState } from "react";
import { faq } from "@/content/faq";
import { EASE, Reveal } from "./ui/Reveal";
import { SectionTitle } from "./ui/Section";
import { Accent } from "./ui/Accent";
import { FONTE_TITULO } from "@/config/site";
import { FaceProfile } from "./ornaments";

/** Resposta com um trecho virando link externo. */
function ComLink({ texto, link }: { texto: string; link: { trecho: string; href: string } }) {
  const i = texto.lastIndexOf(link.trecho);
  if (i < 0) return <>{texto}</>;
  return (
    <>
      {texto.slice(0, i)}
      <a
        href={link.href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-taupe underline decoration-dourado/60 underline-offset-4 transition-colors duration-500 hover:text-dourado-escuro"
      >
        {link.trecho}
        <span className="sr-only"> (abre em nova aba)</span>
      </a>
      {texto.slice(i + link.trecho.length)}
    </>
  );
}

function Item({ pergunta, resposta, link, open, onToggle }: {
  pergunta: string;
  resposta: string;
  link?: { trecho: string; href: string };
  open: boolean;
  onToggle: () => void;
}) {
  const id = useId();
  const btnId = `${id}-btn`;
  const panelId = `${id}-panel`;
  return (
    <li className="border-b border-taupe/15">
      <h3>
        <button
          id={btnId}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className="group flex w-full items-center justify-between gap-6 py-6 text-left md:py-7"
        >
          <span className={`font-display ${FONTE_TITULO.h3} text-[1.2rem] text-taupe md:text-[1.375rem]`}>
            {pergunta}
          </span>
          <span aria-hidden className="relative block size-5 shrink-0 text-dourado-escuro">
            <span className="absolute top-1/2 left-0 h-px w-5 bg-current" />
            <span
              className={`absolute top-0 left-1/2 h-5 w-px bg-current transition-transform duration-500 ease-suave ${
                open ? "scale-y-0" : "scale-y-100"
              }`}
            />
          </span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <m.div
            id={panelId}
            role="region"
            aria-labelledby={btnId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="overflow-hidden"
          >
            <p className="max-w-2xl pb-7 leading-relaxed text-taupe-claro">
              {link ? <ComLink texto={resposta} link={link} /> : resposta}
            </p>
          </m.div>
        )}
      </AnimatePresence>
    </li>
  );
}

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section
      id="faq"
      aria-labelledby="faq-titulo"
      className="relative overflow-hidden bg-cinza py-16 md:py-24 lg:py-28"
    >
      <FaceProfile
        espelhar
        className="bottom-0 -left-10 hidden aspect-[220/320] w-56 text-dourado opacity-[0.18] lg:block xl:w-64"
      />
      <div className="relative z-10 mx-auto grid max-w-7xl gap-12 px-6 md:px-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <SectionTitle id="faq-titulo">
            Perguntas <Accent>frequentes</Accent>
          </SectionTitle>
          <p className="mt-6 max-w-xs leading-relaxed text-taupe-claro">
            Cada caso é único: as respostas abaixo são gerais, e os detalhes são sempre definidos na
            avaliação.
          </p>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-8">
          <ul className="border-t border-taupe/15">
            {faq.map((f, i) => (
              <Item
                key={f.pergunta}
                {...f}
                open={open === i}
                onToggle={() => setOpen(open === i ? null : i)}
              />
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
