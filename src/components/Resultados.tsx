import { FONTE_TITULO } from "@/config/site";
import { BeforeAfter } from "./ui/BeforeAfter";
import { MaybePh } from "./ui/Ph";
import { Photo } from "./ui/Photo";
import { Reveal } from "./ui/Reveal";
import { Section, SectionTitle } from "./ui/Section";
import { Accent } from "./ui/Accent";
import { ArcCircle, Botanical, DotGrid } from "./ornaments";

/**
 * Casos de antes e depois, em public/imagens/resultados/ (sempre com autorização
 * por escrito da paciente). Card sem arquivo mostra o placeholder: para o caso 3,
 * basta salvar antes03.webp e depois03.webp.
 */
const casos = [
  {
    id: "01",
    titulo: "Harmonização facial",
    apoio: "Perfiloplastia · queixo, nariz, lábios e malar",
    descricao:
      "Pontos planejados em conjunto para trazer mais equilíbrio ao perfil, respeitando os traços da paciente.",
  },
  {
    id: "02",
    titulo: "Preenchimento labial",
    apoio: "Lábios",
    descricao: "Contorno e volume pensados para valorizar o desenho natural dos lábios.",
  },
  {
    id: "03",
    titulo: "[PLACEHOLDER: procedimento do caso 3]",
    apoio: "[PLACEHOLDER: área tratada]",
    descricao: "[PLACEHOLDER: descrição curta do caso, sem prometer resultados]",
  },
];

const AVISO_ANTES = "[PLACEHOLDER: foto de antes – inserir com autorização da paciente]";
const AVISO_DEPOIS = "[PLACEHOLDER: foto de depois – inserir com autorização da paciente]";

export function Resultados() {
  return (
    <Section
      id="resultados"
      labelledBy="resultados-titulo"
      ornamentos={
        <>
          <ArcCircle className="top-[38%] left-1/2 aspect-square w-[24rem] -translate-x-1/2 text-dourado opacity-[0.2] md:w-[46rem]" />
          <Botanical
            espelhar
            className="-top-8 -right-8 hidden aspect-[140/320] w-28 rotate-[22deg] text-dourado opacity-[0.18] md:block xl:w-32"
          />
          <DotGrid className="top-[7.5rem] left-[max(24rem,calc(50%-14rem))] hidden aspect-square w-14 text-dourado opacity-[0.35] lg:block" />
        </>
      }
    >
      <div className="max-w-2xl">
        <Reveal>
          <SectionTitle id="resultados-titulo">
            Antes e <Accent>depois</Accent>
          </SectionTitle>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-6 leading-relaxed text-taupe-claro">
            Casos publicados com autorização das pacientes. Arraste a linha para comparar.
          </p>
        </Reveal>
      </div>

      <div className="mt-14 grid items-start gap-10 md:mt-20 md:grid-cols-3 md:gap-8">
        {casos.map((c, i) => (
          <Reveal key={c.id} delay={0.1 * i}>
            <BeforeAfter
              label={`Caso ${i + 1}`}
              antes={
                <Photo
                  src={`/imagens/resultados/antes${c.id}.webp`}
                  alt={`Caso ${i + 1}, antes do procedimento`}
                  sizes="(min-width: 768px) 32vw, 100vw"
                  placeholder={AVISO_ANTES}
                  tone="bege"
                  align="bottom-left"
                />
              }
              depois={
                <Photo
                  src={`/imagens/resultados/depois${c.id}.webp`}
                  alt={`Caso ${i + 1}, depois do procedimento`}
                  sizes="(min-width: 768px) 32vw, 100vw"
                  placeholder={AVISO_DEPOIS}
                  tone="cinza"
                  align="bottom-right"
                />
              }
            />
            <h3 className={`mt-6 font-display ${FONTE_TITULO.h3} text-[1.25rem] text-taupe md:text-[1.375rem]`}>
              <MaybePh text={c.titulo} />
            </h3>
            <p className="mt-2 text-sm text-taupe-claro">
              <MaybePh text={c.apoio} />
            </p>
            <p className="mt-3 text-[0.95rem] leading-relaxed text-taupe-claro">
              <MaybePh text={c.descricao} />
            </p>
          </Reveal>
        ))}
      </div>

      <p className="mt-14 text-sm text-taupe-claro">Resultados variam de pessoa para pessoa.</p>
    </Section>
  );
}
