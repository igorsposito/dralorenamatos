"use client";

import { m, useReducedMotion, useScroll, useTransform, type Variants } from "framer-motion";
import { useId, useRef, type ReactNode } from "react";
import { EASE } from "../ui/Reveal";

/** Parallax dos ornamentos: de +15px a -15px enquanto atravessa a tela (30px no total). */
const PARALLAX = 15;
/** Duração do traço se desenhando. */
export const DESENHO_S = 1.6;

type OrnamentoProps = {
  /** Posição, tamanho, cor (text-*), opacidade e visibilidade por breakpoint. */
  className?: string;
  /** Espelha na horizontal. */
  espelhar?: boolean;
  /** Liga o parallax leve (padrão: sim). */
  parallax?: boolean;
  children: ReactNode;
};

/**
 * Caixa de um ornamento: absoluta, decorativa (aria-hidden, sem clique) e com parallax
 * leve. Desligado com prefers-reduced-motion.
 */
export function Ornamento({ className = "", espelhar = false, parallax = true, children }: OrnamentoProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [PARALLAX, -PARALLAX]);
  return (
    <div
      ref={ref}
      aria-hidden
      className={`pointer-events-none absolute select-none ${espelhar ? "-scale-x-100" : ""} ${className}`}
    >
      <m.div style={{ y: reduce || !parallax ? 0 : y }} className="h-full w-full">
        {children}
      </m.div>
    </div>
  );
}

const tracoVariants = (i: number): Variants => ({
  oculto: { pathLength: 0, opacity: 0 },
  visivel: {
    pathLength: 1,
    opacity: 1,
    transition: {
      pathLength: { duration: DESENHO_S, ease: EASE, delay: i * 0.12 },
      opacity: { duration: 0.01, delay: i * 0.12 },
    },
  },
});

type LinhasProps = {
  viewBox: string;
  paths: readonly string[];
  /** Largura da máscara que "desenha" o traço, em unidades do viewBox. */
  mascara?: number;
  /** Elementos extras dentro do SVG (ex.: ponto na ponta do arco). */
  children?: ReactNode;
  preserveAspectRatio?: string;
  className?: string;
};

/**
 * SVG em traço fino (1px real, `vector-effect: non-scaling-stroke`, cor via currentColor)
 * que se desenha uma vez ao entrar na tela.
 *
 * O desenho é feito por uma MÁSCARA de traço grosso animada com pathLength, e não no
 * próprio traço: com non-scaling-stroke o Chrome aplica o tracejado do pathLength na
 * escala da tela e a linha sai pontilhada. Assim o traço fica sempre com 1px e contínuo.
 */
export function Linhas({ viewBox, paths, mascara = 8, children, preserveAspectRatio, className = "h-full w-full" }: LinhasProps) {
  const reduce = useReducedMotion();
  const id = `orn-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const [x0, y0, w, h] = viewBox.split(" ").map(Number);
  return (
    <m.svg
      viewBox={viewBox}
      preserveAspectRatio={preserveAspectRatio}
      fill="none"
      className={`overflow-visible ${className}`}
      initial={reduce ? "visivel" : "oculto"}
      whileInView="visivel"
      viewport={{ once: true, amount: 0.25 }}
    >
      {!reduce && (
        <defs>
          <mask id={id} maskUnits="userSpaceOnUse" x={x0 - w * 0.2} y={y0 - h * 0.2} width={w * 1.4} height={h * 1.4}>
            {paths.map((d, i) => (
              <m.path
                key={i}
                d={d}
                stroke="#fff"
                strokeWidth={mascara}
                strokeLinecap="round"
                strokeLinejoin="round"
                variants={tracoVariants(i)}
              />
            ))}
          </mask>
        </defs>
      )}
      <g
        mask={reduce ? undefined : `url(#${id})`}
        stroke="currentColor"
        strokeWidth={1}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {paths.map((d, i) => (
          <path key={i} d={d} vectorEffect="non-scaling-stroke" />
        ))}
      </g>
      {children}
    </m.svg>
  );
}
