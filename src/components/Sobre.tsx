import { Photo } from "./ui/Photo";
import { Section, SectionTitle } from "./ui/Section";
import { Reveal } from "./ui/Reveal";
import { GoldLine } from "./ui/GoldLine";
import { Ph } from "./ui/Ph";
import { Accent } from "./ui/Accent";
import { ArcCircle, FaceProfile } from "./ornaments";

export function Sobre() {
  return (
    <Section
      id="sobre"
      labelledBy="sobre-titulo"
      ornamentos={
        <FaceProfile className="-right-6 top-10 hidden aspect-[220/320] w-[24rem] text-dourado opacity-[0.18] lg:block xl:w-[28rem]" />
      }
    >
      <div className="grid items-center gap-16 lg:grid-cols-12 lg:gap-12">
        <Reveal className="relative lg:col-span-5">
          <div className="relative mr-6 aspect-[4/5] md:mr-10">
            {/* Arco saindo por trás da moldura (vem antes no DOM, fica atrás dela) */}
            <ArcCircle className="-bottom-14 -left-12 aspect-square w-52 text-dourado opacity-[0.22] md:-bottom-20 md:-left-20 md:w-80" />
            <span aria-hidden className="absolute inset-0 translate-x-5 translate-y-5 border border-dourado/70 md:translate-x-8 md:translate-y-8" />
            <div className="absolute inset-0 overflow-hidden rounded-[2px]">
              <Photo
                src="/imagens/sobre/ftabout.png"
                alt="Retrato da Dra. Lorena Matos, de camisa preta, sentada com a mão junto ao rosto"
                imgClassName="object-[50%_20%]"
                sizes="(min-width: 1024px) 38vw, 90vw"
                placeholder="Foto: Dra. Lorena no consultório"
              />
            </div>
          </div>
        </Reveal>

        <div className="lg:col-span-6 lg:col-start-7">
          <Reveal>
            <SectionTitle id="sobre-titulo">
              Prazer, eu sou a <Accent depois="." espaco="ml-[0.16em]">Lorena</Accent>
            </SectionTitle>
          </Reveal>
          <Reveal delay={0.1} className="mt-8 space-y-5 text-[1.05rem] leading-relaxed text-taupe-claro">
            <p>
              Acredito que a estética mais bonita é aquela que ninguém aponta, só percebe. Por isso,
              cada atendimento começa com uma conversa: quero entender o que te incomoda, o que você
              gosta em você e como se sente diante do espelho.
            </p>
            <p>
              A partir daí, monto um plano pensado para o seu rosto, o seu corpo e o seu momento,
              respeitando os traços que fazem de você quem você é. Sem exageros e sem padrões
              prontos.
            </p>
            <p>
              Meu compromisso é com um atendimento acolhedor, transparente e sem pressa, do primeiro
              contato ao acompanhamento depois do procedimento.
            </p>
          </Reveal>

          <Reveal delay={0.2} className="mt-10">
            <GoldLine className="w-24" />
            {/* Assinatura à mão: mesma manuscrita dos destaques (Corinthia) */}
            <p className="mt-6 font-accent text-[3.25rem] leading-none [word-spacing:0.18em] text-dourado-destaque md:text-[3.75rem]">
              Dra. Lorena Matos
            </p>
            <p className="mt-3 text-sm leading-snug">
              <Ph>[PLACEHOLDER: formação e registro profissional]</Ph>
            </p>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
