import { getImageProps } from "next/image";
import { ESPECIALIDADE, FONTE_TITULO, NOME, whatsappLink } from "@/config/site";
import { Accent } from "./ui/Accent";
import { Button } from "./ui/Button";
import { WhatsAppIcon } from "./ui/Icons";
import { Parallax } from "./ui/Parallax";

const ALT =
  "Dra. Lorena Matos, de camisa branca, com as mãos entrelaçadas apoiadas sobre a mesa";

/**
 * Art direction: foto 16:9 a partir de 768px (em tela cheia, com o texto à esquerda,
 * a partir de 1280px) e recorte vertical abaixo de 768px. O navegador baixa só uma.
 * Para trocar, substitua public/imagens/hero/hero.jpg e hero-mobile.jpg.
 */
function HeroImage() {
  const common = { alt: ALT, quality: 85, loading: "eager" as const, fetchPriority: "high" as const };
  const {
    props: { srcSet: desktop },
  } = getImageProps({ ...common, src: "/imagens/hero/hero.jpg", width: 2560, height: 1440, sizes: "100vw" });
  const {
    props: { srcSet: mobile, ...rest },
  } = getImageProps({ ...common, src: "/imagens/hero/hero-mobile.jpg", width: 1208, height: 1472, sizes: "100vw" });

  return (
    <picture>
      <source media="(min-width: 768px)" srcSet={desktop} sizes="100vw" />
      <source srcSet={mobile} sizes="100vw" />
      {/* eslint-disable-next-line jsx-a11y/alt-text -- alt vem de getImageProps */}
      <img
        {...rest}
        className="absolute inset-0 h-full w-full object-cover object-[50%_15%] md:object-[right_center] xl:object-[right_top]"
      />
    </picture>
  );
}

export function Hero() {
  return (
    <section id="inicio" aria-labelledby="hero-titulo" className="relative bg-creme">
      {/* Imagem: abaixo do header (60svh) até 1279px. A partir de 1280px, fundo em tela cheia
          (100svh, por trás do header transparente), ancorada no topo direito. */}
      <div className="relative mt-18 h-[56svh] min-h-[380px] overflow-hidden md:mt-20 md:h-[60svh] md:min-h-[400px] xl:absolute xl:inset-0 xl:mt-0 xl:h-auto xl:min-h-0">
        <Parallax>
          <HeroImage />
        </Parallax>
        {/* Celular: a foto se dissolve no creme, sem corte visível, e o texto começa sobre ela */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-b from-creme/0 via-creme/80 via-55% to-creme md:hidden"
        />
        {/* Gradiente creme suave apenas sob o texto (desktop) */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 hidden w-[62%] bg-gradient-to-r from-creme/60 to-transparent xl:block"
        />
      </div>

      <div className="relative z-10 mx-auto -mt-28 flex w-full max-w-7xl px-6 md:mt-0 md:px-10 xl:min-h-[max(100svh,640px)] xl:items-center">
        <div className="hero-in max-w-xl pt-0 pb-28 md:pt-14 xl:max-w-[min(44rem,48vw)] xl:py-32">
          <h1
            id="hero-titulo"
            className={`font-display ${FONTE_TITULO.h1} text-[#54483D] text-balance`}
          >
            {/* A partir de md: "Realçar o que já é seu," / "do jeito mais" / "natural." */}
            Realçar o que já é seu, <br className="max-md:hidden" />
            do jeito mais <br className="max-md:hidden" />
            <Accent h1 depois=".">
              natural
            </Accent>
          </h1>
          <p className="mt-6 max-w-md text-[1.05rem] leading-relaxed text-taupe-claro md:text-lg">
            Harmonização facial e corporal, lábios, perfiloplastia e Ultraformer MPT, planejados a
            partir de uma avaliação individual e sem pressa.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <Button href={whatsappLink()} external icon={<WhatsAppIcon />}>
              Agendar avaliação
            </Button>
            <Button href="#procedimentos" variant="outline">
              Conhecer os procedimentos
            </Button>
          </div>
          <p className="mt-14 text-sm tracking-wide text-taupe-claro">
            {NOME} · {ESPECIALIDADE} · Palmas de Monte Alto (BA)
          </p>
        </div>
      </div>

      {/* Convite discreto para rolar, com um "v" pulsando de leve */}
      <a
        href="#sobre"
        className="group absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1.5 px-3 py-1 text-xs tracking-[0.08em] text-taupe-claro transition-colors duration-500 hover:text-taupe md:bottom-8"
      >
        Conheça mais
        <svg
          aria-hidden
          width="16"
          height="9"
          viewBox="0 0 16 9"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="seta-scroll text-dourado-escuro"
        >
          <path d="M1 1l7 7 7-7" />
        </svg>
      </a>

      {/* Faixa dourada de 10px marcando o fim da hero */}
      <span aria-hidden className="absolute inset-x-0 bottom-0 z-10 block h-[10px] bg-dourado" />
    </section>
  );
}
