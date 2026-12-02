import { FONTE_TITULO, whatsappLink } from "@/config/site";
import { Button } from "./ui/Button";
import { GoldLine } from "./ui/GoldLine";
import { Photo } from "./ui/Photo";
import { Reveal } from "./ui/Reveal";
import { SectionTitle } from "./ui/Section";
import { Accent } from "./ui/Accent";
import { OrganicCurves } from "./ornaments";

const pontos = [
  {
    titulo: "Face",
    texto:
      "Costuma ser considerado para queixas de flacidez e contorno, em regiões como mandíbula, papada, pescoço e terço médio do rosto.",
  },
  {
    titulo: "Corpo",
    texto:
      "Há protocolos para áreas como abdômen, braços, culote e parte interna das coxas, de acordo com a avaliação.",
  },
  {
    titulo: "Após a avaliação",
    texto:
      "A indicação, as áreas, a quantidade de sessões e o intervalo entre elas são definidos individualmente. Nem toda queixa tem indicação para o equipamento.",
  },
];

export function Ultraformer() {
  return (
    <section
      id="ultraformer"
      aria-labelledby="ultraformer-titulo"
      className="relative overflow-hidden bg-bege"
    >
      {/* Ondas (ultrassom) atravessando o fundo; a foto fica por cima */}
      <OrganicCurves className="inset-x-0 bottom-[8%] h-40 text-dourado opacity-[0.2] md:h-64" />
      <div className="relative z-10 grid lg:min-h-[100svh] lg:grid-cols-2">
        <Reveal className="relative min-h-[60svh] lg:min-h-full" y={0}>
          <Photo
            src="/imagens/ultraformer/ultraformephoto.webp"
            alt="Dra. Lorena Matos durante um atendimento no consultório"
            imgClassName="object-[62%_42%] lg:object-[62%_55%]"
            sizes="(min-width: 1024px) 50vw, 100vw"
            placeholder="Foto: Ultraformer MPT (equipamento ou aplicação)"
            tone="cinza"
          />
          <span aria-hidden className="absolute inset-6 border border-creme/60 md:inset-10" />
        </Reveal>

        <div className="flex items-center px-6 py-16 md:px-14 md:py-24 lg:px-20 lg:py-28 xl:px-24">
          <div className="max-w-xl">
            <Reveal>
              <SectionTitle id="ultraformer-titulo">
                Ultraformer MPT, ultrassom <Accent>microfocado</Accent>
              </SectionTitle>
              <p className="mt-6 font-display text-[1.25rem] leading-snug tracking-[-0.015em] text-taupe md:text-[1.375rem]">
                Tecnologia para firmeza e contorno, sem cortes.
              </p>
            </Reveal>
            <Reveal delay={0.1} className="mt-8 space-y-5 leading-relaxed text-taupe-claro">
              <p>
                O equipamento concentra energia de ultrassom em pontos precisos, em diferentes
                profundidades da pele e das camadas de sustentação. O aquecimento controlado tem
                como objetivo estimular a produção natural de colágeno, um processo gradual que
                varia de pessoa para pessoa.
              </p>
              <p>
                A tecnologia MPT permite ajustar a aplicação a cada área, na face e no corpo.
              </p>
            </Reveal>

            <GoldLine className="mt-12 w-full" />
            <ol className="mt-2">
              {pontos.map((p, i) => (
                <Reveal as="li" key={p.titulo} delay={0.08 * i} className="grid grid-cols-[3rem_1fr] gap-4 border-b border-taupe/15 py-7">
                  <span className="font-display text-xl text-dourado-escuro">0{i + 1}</span>
                  <div>
                    <h3 className={`font-display ${FONTE_TITULO.h3} text-[1.25rem] text-taupe md:text-[1.375rem]`}>{p.titulo}</h3>
                    <p className="mt-2 leading-relaxed text-taupe-claro">{p.texto}</p>
                  </div>
                </Reveal>
              ))}
            </ol>

            <Reveal className="mt-12">
              <Button
                href={whatsappLink(
                  "Olá, Dra. Lorena! Vim pelo site e gostaria de agendar uma avaliação para o Ultraformer MPT.",
                )}
                external
                variant="outline"
              >
                Agendar avaliação para Ultraformer
              </Button>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
