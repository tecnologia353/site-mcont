const fs = require("fs"); const sharp = require(process.cwd() + "/node_modules/sharp");
const [dir, img] = process.argv.slice(2);
const P = JSON.parse(fs.readFileSync(dir + "/partes.json", "utf8"));
const M = "#003064", A = "#0080c8";
// versão horizontal: símbolo (x118–319, y56–241) reduzido à altura do nome (y268–345.5)
const H = 96, k = H / 185, simW = 201 * k, gap = 22, dy = (H - 77.5) / 2;
const horiz = (c1, c2) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${(simW + gap + 311).toFixed(2)} ${H}" role="img" aria-label="MCONT Assessoria Contábil">
  <title>MCONT Assessoria Contábil</title>
  <g transform="scale(${k.toFixed(5)}) translate(-118 -56)"><path fill="${c1}" d="${P.simbolo}"/><path fill="${c2}" d="${P.barras}"/></g>
  <g transform="translate(${(simW + gap - 63).toFixed(2)} ${(dy - 268).toFixed(2)})"><path fill="${c1}" fill-rule="evenodd" d="${P.nome}"/><path fill="${c1}" d="${P.sub}"/></g>
</svg>
`;
fs.writeFileSync(dir + "/logo-mcont-horizontal.svg", horiz(M, A));
fs.writeFileSync(dir + "/logo-mcont-horizontal-branco.svg", horiz("#fff", "#fff"));
// símbolo sozinho (ícone)
fs.writeFileSync(dir + "/simbolo-mcont.svg", `<svg xmlns="http://www.w3.org/2000/svg" viewBox="108 46 221 205"><path fill="${M}" d="${P.simbolo}"/><path fill="${A}" d="${P.barras}"/></svg>\n`);
(async () => {
  const png = (svg, largura, out, fundo) => { let s = sharp(dir + "/" + svg, { density: 600 }).resize({ width: largura }); if (fundo) s = s.flatten({ background: fundo }); return s.png().toFile(dir + "/" + out); };
  await png("logo-mcont.svg", 1200, "logo-mcont.png");
  await png("logo-mcont.svg", 1200, "logo-mcont-fundo-branco.png", "#ffffff");
  await png("logo-mcont-branco.svg", 1200, "logo-mcont-branco.png");
  await png("logo-mcont-horizontal.svg", 1200, "logo-mcont-horizontal.png");
  await png("logo-mcont-horizontal-branco.svg", 1200, "logo-mcont-horizontal-branco.png");
  await png("simbolo-mcont.svg", 512, "simbolo-mcont.png");
  // comparação lado a lado: original | SVG | sobreposição
  const W = 447;
  const svgPng = await sharp(dir + "/logo-mcont.svg", { density: 72 }).png().toBuffer();
  const render = await sharp({ create: { width: W, height: W, channels: 3, background: "#fff" } }).composite([{ input: svgPng, left: 53, top: 46 }]).png().toBuffer();
  const diff = await sharp(dir + "/diff.png").resize(W, W).png().toBuffer();
  await sharp({ create: { width: W * 3 + 40, height: W, channels: 3, background: "#e8edf3" } })
    .composite([{ input: await sharp(img).png().toBuffer(), left: 0, top: 0 }, { input: render, left: W + 20, top: 0 }, { input: diff, left: W * 2 + 40, top: 0 }])
    .png().toFile(dir + "/comparacao.png");
  console.log("ok");
})();
