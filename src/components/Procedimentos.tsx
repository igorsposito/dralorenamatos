import { procedimentos, type Procedimento } from "@/content/procedimentos";
import { Photo } from "./ui/Photo";
import { Reveal } from "./ui/Reveal";
import { Section, SectionTitle } from "./ui/Section";
import { Accent } from "./ui/Accent";
import { FONTE_TITULO } from "@/config/site";
import { Botanical, DotGrid } from "./ornaments";

const [facial, corporal, perfil, labios, ultra] = procedimentos;

function CardTexto({ p, large = false }: { p: Procedimento; large?: boolean }) {
  return (
    <div className="mt-6">
      <h3
        className={`font-display ${FONTE_TITULO.h3} text-taupe ${large ? "text-[1.375rem] md:text-[1.5rem]" : "text-[1.25rem] md:text-[1.375rem]"}`}
      >
        {p.titulo}
      </h3>
      <span
        aria-hidden
        className="mt-4 block h-px w-10 bg-dourado transition-[width] duration-700 ease-suave group-hover:w-24"
      />
      <p className={`mt-4 leading-relaxed text-taupe-claro ${large ? "max-w-xl text-[1.05rem]" : "text-[0.98rem]"}`}>
        {p.resumo}
      </p>
    </div>
  );
}

/**
 * Marca d'água na diagonal para fotos que não são do consultório. Fica fora do
 * zoom do hover, para não se mexer. A informação também está no alt da imagem.
 */
function MarcaIlustrativa() {
  return (
    <span aria-hidden className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
      <span className="-rotate-[28deg] border-y border-creme/70 bg-taupe/25 px-6 py-2 backdrop-blur-[2px] text-[0.8rem] font-medium tracking-[0.35em] whitespace-nowrap text-creme/90 uppercase [text-shadow:0_1px_6px_rgba(74,63,53,0.55)] md:text-sm">
        Imagem ilustrativa
      </span>
    </span>
  );
}

function Imagem({ p, sizes, className }: { p: Procedimento; sizes: string; className: string }) {
  return (
    <div className={`relative overflow-hidden rounded-[2px] ${className}`}>
      <div className="absolute inset-0 transition-transform duration-[900ms] ease-suave group-hover:scale-[1.03]">
        <Photo src={p.imagem} alt={p.alt} sizes={sizes} placeholder={p.placeholder} />
      </div>
      {p.ilustrativa && <MarcaIlustrativa />}
    </div>
  );
}

function Alternado({ p, reverse }: { p: Procedimento; reverse?: boolean }) {
  return (
    <Reveal as="article" className="group grid items-center gap-8 md:grid-cols-12 md:gap-12">
      <Imagem
        p={p}
        sizes="(min-width: 768px) 50vw, 100vw"
        className={`aspect-[4/3] md:col-span-7 ${reverse ? "md:order-2 md:col-start-6 md:row-start-1" : ""}`}
      />
      <div className={`md:col-span-5 ${reverse ? "md:order-1 md:col-start-1 md:row-start-1" : "md:col-start-8"} md:[&>div:first-child]:mt-0`}>
        <CardTexto p={p} large />
        {p.id === "ultraformer-mpt" && (
          <a
            href="#ultraformer"
            className="mt-6 inline-flex min-h-11 items-center gap-2 text-[0.95rem] font-medium text-taupe underline decoration-dourado decoration-1 underline-offset-[6px] transition-colors hover:text-dourado-escuro"
          >
            Entenda a tecnologia
          </a>
        )}
      </div>
    </Reveal>
  );
}

export function Procedimentos() {
  return (
    <Section
      id="procedimentos"
      tone="cinza"
      labelledBy="procedimentos-titulo"
      ornamentos={
        <>
          <Botanical className="-top-6 -left-10 hidden aspect-[140/320] w-28 -rotate-[24deg] text-dourado opacity-[0.2] md:block xl:w-32" />
          <DotGrid className="top-10 right-8 aspect-square w-12 text-dourado opacity-[0.3] md:top-14 md:right-[12%] md:w-16" />
        </>
      }
    >
      <div className="grid gap-6 md:grid-cols-12 md:items-end">
        <Reveal className="md:col-span-7">
          <SectionTitle id="procedimentos-titulo">
            Procedimentos para rosto e <Accent>corpo</Accent>
          </SectionTitle>
        </Reveal>
        <Reveal delay={0.1} className="md:col-span-5">
          <p className="max-w-md leading-relaxed text-taupe-claro">
            Cada procedimento é indicado depois de uma avaliação, e o plano pode combinar técnicas
            diferentes conforme o seu objetivo.
          </p>
        </Reveal>
      </div>

      {/* Bloco 1: um destaque grande + dois menores */}
      <div className="mt-16 grid gap-14 md:mt-24 lg:grid-cols-12 lg:gap-10">
        <Reveal as="article" className="group lg:col-span-7">
          <Imagem p={facial} sizes="(min-width: 1024px) 58vw, 100vw" className="aspect-[4/5] md:aspect-[5/4] lg:aspect-[5/6]" />
          <CardTexto p={facial} large />
        </Reveal>
        <div className="grid gap-14 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1 lg:gap-12 lg:pt-24">
          {[corporal, perfil].map((p, i) => (
            <Reveal as="article" key={p.id} delay={0.1 * (i + 1)} className="group">
              <Imagem p={p} sizes="(min-width: 1024px) 40vw, (min-width: 640px) 50vw, 100vw" className="aspect-[3/2]" />
              <CardTexto p={p} />
            </Reveal>
          ))}
        </div>
      </div>

      <span aria-hidden className="my-20 block h-px w-full bg-dourado/40 md:my-28" />

      {/* Bloco 2: linhas alternadas */}
      <div className="space-y-20 md:space-y-28">
        <Alternado p={labios} />
        <Alternado p={ultra} reverse />
      </div>
    </Section>
  );
}
