"use client";

import { m, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { EASE } from "../ui/Reveal";
import { DESENHO_S, Linhas, Ornamento } from "./LineArt";
import {
  ARCO,
  ARCO_PONTA,
  ARCO_VIEWBOX,
  CURVAS,
  CURVAS_VIEWBOX,
  PERFIL,
  PERFIL_VIEWBOX,
  RAMO,
  RAMO_VIEWBOX,
} from "./paths";

/*
 * Ornamentos em linha fina para os fundos das seções. Todos decorativos (aria-hidden,
 * sem clique), cor via currentColor: passe a cor e a opacidade no className, junto com
 * posição, tamanho e visibilidade por breakpoint. Ex.:
 *   <FaceProfile className="right-0 top-10 w-72 text-dourado opacity-[0.12]" />
 */

type Props = { className?: string; espelhar?: boolean; parallax?: boolean };

/** Perfil feminino em traço contínuo (testa, nariz, lábios, queixo). Elemento-assinatura. */
export function FaceProfile(props: Props) {
  return (
    <Ornamento {...props}>
      <Linhas viewBox={PERFIL_VIEWBOX} paths={PERFIL} mascara={10} />
    </Ornamento>
  );
}

/** Ramo com folhas finas e alongadas. */
export function Botanical(props: Props) {
  return (
    <Ornamento {...props}>
      <Linhas viewBox={RAMO_VIEWBOX} paths={RAMO} mascara={7} />
    </Ornamento>
  );
}

/** Três curvas paralelas suaves (seda, contorno, ondas). */
export function OrganicCurves(props: Props) {
  return (
    <Ornamento {...props}>
      <Linhas viewBox={CURVAS_VIEWBOX} paths={CURVAS} mascara={16} preserveAspectRatio="none" />
    </Ornamento>
  );
}

/** Círculo incompleto com um ponto dourado na ponta. */
export function ArcCircle(props: Props) {
  return (
    <Ornamento {...props}>
      <Linhas viewBox={ARCO_VIEWBOX} paths={ARCO} mascara={8}>
        <m.circle
          cx={ARCO_PONTA.cx}
          cy={ARCO_PONTA.cy}
          r={3.5}
          className="fill-dourado"
          variants={{ oculto: { opacity: 0 }, visivel: { opacity: 1, transition: { delay: DESENHO_S * 0.9, duration: 0.4 } } }}
        />
      </Linhas>
    </Ornamento>
  );
}

/** Pequena grade de pontos 5x5. */
export function DotGrid({ className = "", ...props }: Props) {
  const reduce = useReducedMotion();
  const pontos = Array.from({ length: 25 }, (_, i) => ({ cx: 4 + (i % 5) * 14, cy: 4 + Math.floor(i / 5) * 14 }));
  return (
    <Ornamento className={className} {...props}>
      <m.svg
        viewBox="0 0 64 64"
        className="h-full w-full"
        initial={reduce ? false : { opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: EASE }}
      >
        {pontos.map((p) => (
          <circle key={`${p.cx}-${p.cy}`} cx={p.cx} cy={p.cy} r={1.3} fill="currentColor" />
        ))}
      </m.svg>
    </Ornamento>
  );
}

/**
 * Monograma "LM" do logo como marca d'água. Usa o PNG do monograma que o header já
 * carrega como máscara, pintado com currentColor (nenhuma imagem nova).
 */
export function Monogram({ className = "", ...props }: Props) {
  const reduce = useReducedMotion();
  // A máscara (PNG) só é aplicada perto da tela: como imagem de CSS ela seria baixada
  // já no carregamento e disputaria banda com a foto da hero no mobile.
  const [perto, setPerto] = useState(false);
  const mascara = perto ? "url(/imagens/logo/lm-monograma-taupe.png)" : undefined;
  return (
    <Ornamento className={className} {...props}>
      <m.div
        className="aspect-[369/400] h-full w-full"
        style={{
          backgroundColor: perto ? "currentColor" : "transparent",
          maskImage: mascara,
          WebkitMaskImage: mascara,
          maskSize: "contain",
          WebkitMaskSize: "contain",
          maskRepeat: "no-repeat",
          WebkitMaskRepeat: "no-repeat",
          maskPosition: "center",
          WebkitMaskPosition: "center",
        }}
        initial={reduce ? false : { opacity: 0 }}
        whileInView={{ opacity: 1 }}
        onViewportEnter={() => setPerto(true)}
        viewport={{ once: true, margin: "400px 0px" }}
        transition={{ duration: 1.6, ease: EASE }}
      />
    </Ornamento>
  );
}
