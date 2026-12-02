// Gera a logo da MCONT em SVG a partir das medidas da imagem original (447×447 px).
const fs = require("fs");
const carregar = require("./ttf.cjs");
const MARINHO = "#003064", AZUL = "#0080c8";
const f = (n) => +n.toFixed(2);
const pol = (pts) => "M" + pts.map(([x, y]) => `${f(x)} ${f(y)}`).join("L") + "Z";

// Símbolo: M com a perna direita virando seta.
// Retas medidas: diagonal descendente x = y+55 (borda de cima) e x = y+18 (de baixo);
// diagonal subindo x = 356-y (de cima) e x = 393-y (de baixo).
const M = pol([
  [118, 88], [144, 88], [206, 150], // desce pela borda de cima da diagonal
  [275, 81], [266, 72], [319, 56], [304, 112.5], [291.5, 102.5], // sobe até a ponta da seta
  [206, 188], // volta pela borda de baixo até o vértice
  [145, 127], [145, 241], [118, 241],
]);
// Barras azuis com o topo recortado em paralelo às diagonais.
const barras = [
  pol([[155, 152.5], [182, 179.5], [182, 241], [155, 241]]),
  pol([[192, 189], [205.5, 202.5], [220, 188], [220, 241], [192, 241]]),
  pol([[229, 180], [257, 152], [257, 241], [229, 241]]),
  pol([[267, 143], [294, 116], [294, 241], [267, 241]]),
];

// "MCONT" desenhado em formas geométricas (topo y=268, base y=326,5).
const T0 = 268, B0 = 327;
const letraM = pol([[63, T0], [87, T0], [97, 309.5], [107, T0], [131, T0], [131, B0], [116, B0], [116, 284], [104.5, B0], [89.5, B0], [78, 284], [78, B0], [63, B0]]);
const elipse = (cx, cy, rx, ry, sentido) => {
  const s = sentido ? 1 : 0;
  return `M${f(cx - rx)} ${f(cy)}A${rx} ${ry} 0 1 ${s} ${f(cx + rx)} ${f(cy)}A${rx} ${ry} 0 1 ${s} ${f(cx - rx)} ${f(cy)}Z`;
};
const letraO = elipse(225.5, 297.5, 30.5, 31.5, 1) + elipse(225.5, 297.5, 14.5, 20, 0);
// C: anel com a abertura à direita entre y=287 e y=305.
const cx = 165, cy = 297.5, rx = 28.8, ry = 31.5, irx = 13, iry = 20;
const ang = (y, r) => Math.sqrt(1 - ((y - cy) / r) ** 2);
const xo1 = cx + rx * ang(287, ry), xo2 = cx + rx * ang(305.5, ry), xi1 = cx + irx * ang(287, iry), xi2 = cx + irx * ang(305.5, iry);
const letraC = `M${f(xo1)} 287A${rx} ${ry} 0 1 0 ${f(xo2)} 305.5L${f(xi2)} 305.5A${irx} ${iry} 0 1 1 ${f(xi1)} 287Z`;
const letraN = pol([[262, T0], [283, T0], [303, 309], [303, T0], [318, T0], [318, B0], [297.5, B0], [277, 286], [277, B0], [262, B0]]);
const letraT = pol([[320, T0], [374, T0], [374, 279], [355, 279], [355, B0], [340, B0], [340, 279], [320, 279]]);

// Subtítulo em Arial Bold convertida em contornos, cada letra na posição medida.
const fonte = carregar("C:/Windows/Fonts/arialbd.ttf");
const s = 12.5 / fonte.capHeight, base = 345.5;
const texto = "ASSESSORIACONTÁBIL";
const esquerdas = [64, 83, 100, 117, 133, 150, 167, 187, 205, 215, 243, 262, 282, 300, 317, 336, 354, 366];
const sub = [...texto].map((ch, i) => { const g = fonte.gid(ch.codePointAt(0)); return fonte.path(g, esquerdas[i] - fonte.xMin(g) * s, base, s); }).join("");

// Recorte: conteúdo vai de x 63–374 e y 56–345.
const [vx, vy, vw, vh] = [53, 46, 331, 309];
const svg = (cor1, cor2) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vx} ${vy} ${vw} ${vh}" width="${vw}" height="${vh}" role="img" aria-label="MCONT Assessoria Contábil">
  <title>MCONT Assessoria Contábil</title>
  <path fill="${cor1}" d="${M}"/>
  <path fill="${cor2}" d="${barras.join("")}"/>
  <path fill="${cor1}" fill-rule="evenodd" d="${letraM}${letraC}${letraO}${letraN}${letraT}"/>
  <path fill="${cor1}" d="${sub}"/>
</svg>
`;
const saida = process.argv[2];
fs.writeFileSync(`${saida}/logo-mcont.svg`, svg(MARINHO, AZUL));
fs.writeFileSync(`${saida}/logo-mcont-branco.svg`, svg("#ffffff", "#ffffff"));
// Partes para o componente React.
fs.writeFileSync(`${saida}/partes.json`, JSON.stringify({ viewBox: `${vx} ${vy} ${vw} ${vh}`, simbolo: M, barras: barras.join(""), nome: letraM + letraC + letraO + letraN + letraT, sub }, null, 1));
console.log("ok");
