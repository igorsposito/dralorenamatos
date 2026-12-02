"use client";

import { m, useReducedMotion } from "framer-motion";
import { useId } from "react";
import { EASE } from "./Reveal";

type Tom = "creme" | "bege" | "cinza";
type Variante = "esquerda" | "direita" | "reta";

/** Classes literais (o Tailwind precisa ver cada uma escrita por extenso). */
const FUNDO: Record<Tom, string> = { creme: "bg-creme", bege: "bg-bege", cinza: "bg-cinza" };
const PREENCHE: Record<Tom, string> = { creme: "fill-creme", bege: "fill-bege", cinza: "fill-cinza" };

/**
 * Curvas no viewBox 1440x60 (esticado na largura). `meio` é a altura da curva no centro,
 * em % da altura, para posicionar o losango: y(0,5) = (y0 + 3·y1 + 3·y2 + y3) / 8.
 */
const CURVAS: Record<Variante, { d: string; meio: number }> = {
  esquerda: { d: "M0,44 C480,8 960,54 1440,20", meio: ((44 + 24 + 162 + 20) / 8 / 60) * 100 },
  direita: { d: "M0,20 C480,54 960,8 1440,44", meio: ((20 + 162 + 24 + 44) / 8 / 60) * 100 },
  reta: { d: "M0,34 C480,26 960,26 1440,34", meio: ((34 + 78 + 78 + 34) / 8 / 60) * 100 },
};

/**
 * Transição entre seções. Cores diferentes: a troca de fundo vira uma curva orgânica
 * suave na cor da próxima seção, com uma linha dourada fina sobre a curva (~36% da
 * largura, centralizada) e um losango no meio; a linha se desenha ao entrar na tela.
 * Mesma cor: só a linha fina centralizada com o losango.
 */
export function SectionDivider({
  de,
  para,
  variante = "esquerda",
}: {
  de: Tom;
  para: Tom;
  variante?: Variante;
}) {
  const reduce = useReducedMotion();
  const id = `div-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const curva = de === para ? { d: "M0,30 L1440,30", meio: 50 } : CURVAS[variante];
  const fill = `${curva.d} L1440,60 L0,60 Z`;

  return (
    <div aria-hidden className={`pointer-events-none relative h-6 select-none md:h-12 ${FUNDO[de]}`}>
      <m.svg
        viewBox="0 0 1440 60"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full overflow-visible"
        initial={reduce ? "visivel" : "oculto"}
        whileInView="visivel"
        viewport={{ once: true, amount: 0.5 }}
      >
        {de !== para && <path d={fill} className={PREENCHE[para]} />}
        {/* A máscara recorta o trecho central da linha. Com movimento reduzido ela já
            nasce no estado final (initial = "visivel"). */}
        <defs>
          <mask id={id} maskUnits="userSpaceOnUse" x="0" y="-20" width="1440" height="100">
            {/* Cresce do centro para os lados até cobrir ~36% da largura */}
            <m.path
              d={curva.d}
              fill="none"
              stroke="#fff"
              strokeWidth={24}
              variants={{
                oculto: { pathLength: 0, pathOffset: 0.5 },
                visivel: { pathLength: 0.36, pathOffset: 0.32, transition: { duration: 1.4, ease: EASE } },
              }}
            />
          </mask>
        </defs>
        <path
          d={curva.d}
          fill="none"
          stroke="currentColor"
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
          className="text-dourado opacity-60"
          mask={`url(#${id})`}
        />
      </m.svg>
      {/* Losango no meio da curva (fora do SVG para não esticar) */}
      <m.span
        className="absolute left-1/2 block size-[7px] -translate-x-1/2 -translate-y-1/2 rotate-45 bg-dourado"
        style={{ top: `${curva.meio}%` }}
        initial={reduce ? false : { opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.5, ease: EASE }}
      />
    </div>
  );
}
