"use client";

import { useId, useState, type ReactNode } from "react";

type BeforeAfterProps = {
  antes: ReactNode;
  depois: ReactNode;
  label: string;
};

/** Slider simples de comparação antes/depois, acessível por teclado (input range). */
export function BeforeAfter({ antes, depois, label }: BeforeAfterProps) {
  const [pos, setPos] = useState(50);
  const id = useId();
  return (
    <div className="group relative aspect-[4/5] select-none overflow-hidden rounded-[2px]">
      <div className="absolute inset-0">{depois}</div>
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        {antes}
      </div>

      <span className="pointer-events-none absolute top-4 left-4 bg-creme/85 px-2.5 py-1 text-xs text-taupe">
        Antes
      </span>
      <span className="pointer-events-none absolute top-4 right-4 bg-creme/85 px-2.5 py-1 text-xs text-taupe">
        Depois
      </span>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 w-px bg-dourado"
        style={{ left: `${pos}%` }}
      >
        <span className="absolute top-1/2 left-1/2 flex size-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-dourado bg-creme/90 text-dourado-escuro transition-transform duration-500 ease-suave group-hover:scale-105">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25">
            <path d="M9 6l-6 6 6 6M15 6l6 6-6 6" />
          </svg>
        </span>
      </div>

      <label htmlFor={id} className="sr-only">
        {label}: arraste para comparar antes e depois
      </label>
      <input
        id={id}
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        className="ba-range absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  );
}
