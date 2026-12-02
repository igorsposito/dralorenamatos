/**
 * Desenhos dos ornamentos (paths SVG próprios, em traço). Gerados uma vez, no módulo.
 * Coordenadas no viewBox de cada ornamento.
 */

/* ------------------------------------------------------------------------- */
/* Perfil feminino: nuca e cabelo, testa, nariz, lábios, queixo e pescoço     */
/* ------------------------------------------------------------------------- */
export const PERFIL_VIEWBOX = "0 0 220 320";
export const PERFIL = [
  // nuca/cabelo → topo da cabeça
  "M30,312 C12,250 8,170 24,112 C38,62 74,24 118,22 " +
    // testa → arco da sobrancelha → raiz do nariz
    "C140,22 150,50 151,80 C152,94 146,102 147,112 " +
    // dorso e ponta do nariz → columela
    "C150,128 166,146 176,158 C179,162 176,168 170,168 C166,168 161,169 159,172 " +
    // filtro e lábio superior → comissura → lábio inferior
    "C157,176 160,180 165,184 C168,187 164,190 159,191 C164,193 167,198 164,203 " +
    // sulco do queixo → queixo → mandíbula → pescoço
    "C161,208 154,208 154,213 C154,220 164,226 162,236 C160,246 148,250 138,252 " +
    "C131,254 127,272 129,310",
] as const;

/* ------------------------------------------------------------------------- */
/* Ramo botânico: haste curva e folhas finas e alongadas, alternadas          */
/* ------------------------------------------------------------------------- */
export const RAMO_VIEWBOX = "0 0 140 320";

type Folha = { x: number; y: number; ang: number; len: number };

/** Folha fina: duas curvas da base até a ponta, abertas para os dois lados. */
function folha({ x, y, ang, len }: Folha) {
  const r = (ang * Math.PI) / 180;
  const tx = x + Math.cos(r) * len;
  const ty = y + Math.sin(r) * len;
  const mx = (x + tx) / 2;
  const my = (y + ty) / 2;
  const nx = -Math.sin(r);
  const ny = Math.cos(r);
  const w = len * 0.2;
  const f = (n: number) => n.toFixed(1);
  return `M${f(x)},${f(y)} Q${f(mx + nx * w)},${f(my + ny * w)} ${f(tx)},${f(ty)} Q${f(mx - nx * w)},${f(my - ny * w)} ${f(x)},${f(y)}`;
}

const FOLHAS: Folha[] = [
  { x: 69, y: 270, ang: -148, len: 62 },
  { x: 70, y: 238, ang: -34, len: 58 },
  { x: 72, y: 204, ang: -142, len: 54 },
  { x: 73, y: 170, ang: -40, len: 50 },
  { x: 73, y: 136, ang: -136, len: 44 },
  { x: 72, y: 104, ang: -46, len: 38 },
  { x: 70, y: 74, ang: -128, len: 32 },
  { x: 68, y: 48, ang: -56, len: 26 },
  { x: 66, y: 26, ang: -96, len: 22 },
];

export const RAMO = [
  "M66,316 C62,240 78,150 66,26",
  ...FOLHAS.map(folha),
] as const;

/* ------------------------------------------------------------------------- */
/* Curvas orgânicas: três ondas paralelas, como seda ou contorno de corpo     */
/* ------------------------------------------------------------------------- */
export const CURVAS_VIEWBOX = "0 0 1200 400";
const onda = (dy: number, dx: number) =>
  `M-40,${260 + dy} C${220 + dx},${120 + dy} ${420 + dx},${330 + dy} ${680 + dx},${210 + dy} ` +
  `C${900 + dx},${110 + dy} ${1040 + dx},${170 + dy} 1240,${90 + dy}`;
export const CURVAS = [onda(0, 0), onda(24, 14), onda(48, 28)] as const;

/* ------------------------------------------------------------------------- */
/* Arco: círculo incompleto (300°) com um ponto na ponta                      */
/* ------------------------------------------------------------------------- */
export const ARCO_VIEWBOX = "0 0 300 300";
export const ARCO = ["M18.4,102.1 A140,140 0 1 1 42.8,240"] as const;
export const ARCO_PONTA = { cx: 42.8, cy: 240 };
