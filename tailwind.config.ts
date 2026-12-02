import type { Config } from "tailwindcss";

/**
 * Paleta e tipografia da marca Dra. Lorena Matos.
 * Carregado pelo Tailwind v4 via `@config` em src/app/globals.css.
 */
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bege: "#E8DCCB",
        cinza: "#E6E2DD",
        creme: "#F7F2EA",
        dourado: {
          DEFAULT: "#C9A46A",
          escuro: "#7A5C2E",
          // palavras manuscritas em destaque nos títulos
          destaque: "#B08A4F",
        },
        taupe: {
          DEFAULT: "#4A3F35",
          // #7A6B5D do briefing, levemente escurecido para contraste AA sobre bege e cinza
          claro: "#6B5C4F",
        },
      },
      transitionTimingFunction: {
        suave: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
};

export default config;
