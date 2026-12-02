import { SectionTitle } from "./ui/Section";
import { Reveal } from "./ui/Reveal";
import { Accent } from "./ui/Accent";
import { GoldLine } from "./ui/GoldLine";
import { FONTE_TITULO } from "@/config/site";
import { Monogram } from "./ornaments";

const etapas = [
  {
    titulo: "Avaliação",
    texto:
      "Uma conversa individual para entender suas expectativas, analisar face ou corpo e esclarecer dúvidas, sem compromisso de realizar procedimento.",
  },
  {
    titulo: "Plano personalizado",
    texto:
      "Você recebe a proposta do que é indicado para o seu caso, com as etapas, os cuidados e o tempo envolvido explicados com clareza.",
  },
  {
    titulo: "Acompanhamento",
    texto:
      "Depois do procedimento, a Dra. Lorena acompanha sua evolução e fica disponível para orientar no que for preciso.",
  },
];

export function ComoFunciona() {
  return (
    <section
      id="como-funciona"
      aria-labelledby="como-titulo"
      className="relative overflow-hidden bg-bege py-16 md:py-24 lg:py-28"
    >
      {/* Marca d'água na lateral direita, na altura do título (longe dos textos das etapas) */}
      <Monogram className="top-12 -right-32 hidden h-[34rem] w-[31.4rem] text-taupe opacity-[0.055] lg:block xl:-right-24" />
      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-10">
        <Reveal className="max-w-2xl">
          <SectionTitle id="como-titulo">
            Como funciona o seu <Accent>atendimento</Accent>
          </SectionTitle>
          <p className="mt-6 text-lg leading-relaxed text-taupe-claro">
            Três etapas, sempre no seu tempo.
          </p>
        </Reveal>

        <ol className="relative mt-16 grid gap-14 pl-20 md:mt-24 md:grid-cols-3 md:gap-12 md:pl-0">
          {etapas.map((e, i) => (
            <Reveal as="li" key={e.titulo} delay={0.12 * i} className="relative">
              {/* Ligação até a próxima etapa: um trecho por etapa, de número a número,
                  então a linha vai do 01 ao 03 sem falhas em qualquer largura. */}
              {i < etapas.length - 1 && (
                <>
                  <span aria-hidden className="absolute top-12 right-[-2.5rem] left-[8rem] hidden md:block">
                    <GoldLine className="w-full" />
                  </span>
                  <span aria-hidden className="absolute top-[4.75rem] -bottom-[3rem] -left-12 flex md:hidden">
                    <GoldLine vertical className="h-full" />
                  </span>
                </>
              )}
              <span className="absolute top-0 -left-20 flex h-16 w-16 items-center justify-center font-display text-[3.3rem] leading-none text-dourado-escuro md:static md:mb-8 md:flex md:h-24 md:w-auto md:justify-start md:text-[6rem]">
                0{i + 1}
              </span>
              <h3 className={`font-display ${FONTE_TITULO.h3} text-[1.375rem] text-taupe md:text-[1.5rem]`}>
                {e.titulo}
              </h3>
              <p className="mt-4 max-w-sm text-[1.0625rem] leading-[1.7] text-taupe-claro md:text-lg">
                {e.texto}
              </p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
