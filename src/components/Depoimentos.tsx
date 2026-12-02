"use client";

import { useEffect, useRef, useState } from "react";
import { depoimentos, type Depoimento } from "@/content/depoimentos";
import { MaybePh } from "./ui/Ph";
import { Reveal } from "./ui/Reveal";
import { SectionTitle } from "./ui/Section";
import { Accent } from "./ui/Accent";

/** Inicial da paciente para o avatar; com placeholder, mostra "?" (marcado para troca). */
function inicial(nome: string) {
  return nome.startsWith("[PLACEHOLDER") ? "?" : nome.trim().charAt(0).toUpperCase();
}

/** Cinco estrelas em traço fino com preenchimento suave (decorativas). */
function Estrelas() {
  const d =
    "M8 1.2l1.95 4.1 4.5.55-3.3 3.1.85 4.45L8 11.2l-4 2.2.85-4.45-3.3-3.1 4.5-.55L8 1.2z";
  return (
    <span aria-hidden className="mt-5 flex gap-1 text-dourado">
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} viewBox="0 0 16 16" className="size-4">
          <path d={d} fill="currentColor" fillOpacity={0.35} stroke="currentColor" strokeWidth={1} strokeLinejoin="round" />
        </svg>
      ))}
    </span>
  );
}

function Card({ d }: { d: Depoimento }) {
  return (
    <figure className="relative flex h-full flex-col rounded-lg border border-dourado/35 bg-creme p-8 shadow-[0_18px_40px_-28px_rgba(74,63,53,0.35)] md:p-10">
      {/* Aspas tipográficas discretas no canto */}
      <span
        aria-hidden
        className="absolute top-5 right-7 font-display text-[4.5rem] leading-none text-dourado/45 select-none"
      >
        &rdquo;
      </span>
      <figcaption className="flex items-center gap-4 pr-10">
        <span
          aria-hidden
          className="flex size-12 shrink-0 items-center justify-center rounded-full bg-bege font-display text-[1.6rem] leading-none text-taupe"
        >
          {inicial(d.nome)}
        </span>
        <span className="min-w-0 text-sm leading-snug">
          <span className="block text-taupe">
            <MaybePh text={d.nome} />
          </span>
          <span className="mt-0.5 block text-taupe-claro">
            <MaybePh text={d.detalhe} />
          </span>
        </span>
      </figcaption>
      <Estrelas />
      <blockquote className="mt-5 flex-1 text-base leading-relaxed text-taupe md:text-[1.0625rem]">
        <MaybePh text={d.texto} />
      </blockquote>
    </figure>
  );
}

export function Depoimentos() {
  const lista = useRef<HTMLUListElement>(null);
  const [ativo, setAtivo] = useState(0);

  // Ponto ativo do carrossel (mobile): o card mais próximo do início da faixa visível
  useEffect(() => {
    const ul = lista.current;
    if (!ul) return;
    const onScroll = () => {
      const itens = [...ul.children] as HTMLElement[];
      const base = ul.getBoundingClientRect().left;
      let melhor = 0;
      let dist = Infinity;
      itens.forEach((el, i) => {
        const dd = Math.abs(el.getBoundingClientRect().left - base - 24);
        if (dd < dist) { dist = dd; melhor = i; }
      });
      setAtivo(melhor);
    };
    ul.addEventListener("scroll", onScroll, { passive: true });
    return () => ul.removeEventListener("scroll", onScroll);
  }, []);

  const irPara = (i: number) => {
    const el = lista.current?.children[i] as HTMLElement | undefined;
    el?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" });
  };

  return (
    <section
      id="depoimentos"
      aria-labelledby="depoimentos-titulo"
      className="relative overflow-hidden bg-cinza py-16 md:py-24 lg:py-28"
    >
      <div className="relative z-10 mx-auto w-full max-w-7xl lg:px-10">
        <Reveal className="px-6 md:px-10 lg:px-0">
          <SectionTitle id="depoimentos-titulo">
            O que dizem as <Accent>pacientes</Accent>
          </SectionTitle>
        </Reveal>

        {/* Mobile/tablet: carrossel com scroll-snap (um card e o próximo aparecendo).
            Desktop: 3 cards lado a lado, todos com a mesma altura. */}
        {/* A entrada anima o grupo todo: cards fora da faixa visível do carrossel não
            disparam a animação individual e ficariam deslocados. */}
        <Reveal delay={0.1}>
          <ul
            ref={lista}
            aria-label="Depoimentos de pacientes"
            className="no-scrollbar mt-12 flex snap-x snap-mandatory items-stretch gap-4 overflow-x-auto scroll-px-6 px-6 pt-2 pb-6 md:scroll-px-10 md:px-10 lg:mt-16 lg:grid lg:grid-cols-3 lg:gap-8 lg:overflow-visible lg:px-0 lg:pb-2"
          >
            {depoimentos.map((d, i) => (
              <li key={i} className="w-[85%] shrink-0 snap-start sm:w-[60%] lg:w-auto">
                <Card d={d} />
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Indicadores (só no carrossel) */}
        <div className="mt-2 flex justify-center gap-2.5 lg:hidden">
          {depoimentos.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => irPara(i)}
              aria-label={`Ver depoimento ${i + 1} de ${depoimentos.length}`}
              aria-current={ativo === i ? "true" : undefined}
              className="flex size-6 items-center justify-center"
            >
              <span
                className={`block h-1.5 rounded-full transition-all duration-500 ease-suave ${
                  ativo === i ? "w-5 bg-dourado-escuro" : "w-1.5 bg-taupe/30"
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
