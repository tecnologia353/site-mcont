/**
 * Empacota a exportação estática (pasta `out`) em `mcont-deploy.zip`,
 * com index.html e _next na raiz do ZIP, pronto para extrair em `httpdocs` no Plesk.
 *
 * Sem dependências: escreve o ZIP direto (deflate do zlib), sempre com "/" nos caminhos,
 * o que evita o problema do Compress-Archive do Windows ao extrair em Linux.
 *
 * Uso: npm run deploy:plesk   (roda `next build` antes deste script)
 */
import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { join, relative, resolve, sep } from "node:path";
import { deflateRawSync } from "node:zlib";
import * as zlib from "node:zlib";

const raiz = resolve(import.meta.dirname, "..");
const origem = join(raiz, "out");
const destino = join(raiz, "mcont-deploy.zip");

// Nunca publicar: notas internas, mapas de código, segredos e lixo de sistema.
const ignorar = [/\.md$/i, /\.map$/i, /(^|\/)\.env/i, /(^|\/)\.DS_Store$/, /(^|\/)Thumbs\.db$/i, /\.pem$/i];

function falhar(msg) {
  console.error(`\n✗ ${msg}`);
  process.exit(1);
}

if (!existsSync(join(origem, "index.html"))) {
  falhar("Pasta out/ sem index.html. Rode `npm run build` (com output: \"export\") antes.");
}

function listar(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const caminho = join(dir, e.name);
    return e.isDirectory() ? listar(caminho) : [caminho];
  });
}

const tabelaCrc = Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});
const crc32 =
  typeof zlib.crc32 === "function"
    ? (buf) => zlib.crc32(buf) >>> 0
    : (buf) => {
        let c = 0xffffffff;
        for (const b of buf) c = tabelaCrc[(c ^ b) & 0xff] ^ (c >>> 8);
        return (c ^ 0xffffffff) >>> 0;
      };

function dataDos(d) {
  const hora = (d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1);
  const data = ((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate();
  return { hora, data };
}

const arquivos = listar(origem)
  .map((abs) => ({ abs, nome: relative(origem, abs).split(sep).join("/") }))
  .filter(({ nome }) => !ignorar.some((re) => re.test(nome)))
  .sort((a, b) => a.nome.localeCompare(b.nome));

const locais = [];
const central = [];
let offset = 0;

for (const { abs, nome } of arquivos) {
  const dados = readFileSync(abs);
  const comprimido = deflateRawSync(dados, { level: 9 });
  const usarDeflate = comprimido.length < dados.length;
  const corpo = usarDeflate ? comprimido : dados;
  const metodo = usarDeflate ? 8 : 0;
  const crc = crc32(dados);
  const { hora, data } = dataDos(statSync(abs).mtime);
  const nomeBuf = Buffer.from(nome, "utf8");

  const local = Buffer.alloc(30);
  local.writeUInt32LE(0x04034b50, 0);
  local.writeUInt16LE(20, 4); // versão necessária
  local.writeUInt16LE(0x0800, 6); // nomes em UTF-8
  local.writeUInt16LE(metodo, 8);
  local.writeUInt16LE(hora, 10);
  local.writeUInt16LE(data, 12);
  local.writeUInt32LE(crc, 14);
  local.writeUInt32LE(corpo.length, 18);
  local.writeUInt32LE(dados.length, 22);
  local.writeUInt16LE(nomeBuf.length, 26);
  local.writeUInt16LE(0, 28);
  locais.push(local, nomeBuf, corpo);

  const cab = Buffer.alloc(46);
  cab.writeUInt32LE(0x02014b50, 0);
  cab.writeUInt16LE(0x0314, 4); // feito por: Unix, v2.0 (permite permissões)
  cab.writeUInt16LE(20, 6);
  cab.writeUInt16LE(0x0800, 8);
  cab.writeUInt16LE(metodo, 10);
  cab.writeUInt16LE(hora, 12);
  cab.writeUInt16LE(data, 14);
  cab.writeUInt32LE(crc, 16);
  cab.writeUInt32LE(corpo.length, 20);
  cab.writeUInt32LE(dados.length, 24);
  cab.writeUInt16LE(nomeBuf.length, 28);
  cab.writeUInt16LE(0, 30);
  cab.writeUInt16LE(0, 32);
  cab.writeUInt16LE(0, 34);
  cab.writeUInt16LE(0, 36);
  cab.writeUInt32LE((0o100644 << 16) >>> 0, 38); // -rw-r--r--
  cab.writeUInt32LE(offset, 42);
  central.push(cab, nomeBuf);

  offset += local.length + nomeBuf.length + corpo.length;
}

const tamanhoCentral = central.reduce((s, b) => s + b.length, 0);
const fim = Buffer.alloc(22);
fim.writeUInt32LE(0x06054b50, 0);
fim.writeUInt16LE(arquivos.length, 8);
fim.writeUInt16LE(arquivos.length, 10);
fim.writeUInt32LE(tamanhoCentral, 12);
fim.writeUInt32LE(offset, 16);

if (existsSync(destino)) rmSync(destino);
const zip = Buffer.concat([...locais, ...central, fim]);
writeFileSync(destino, zip);

const ignorados = listar(origem).length - arquivos.length;
console.log(`\n✓ ${destino}`);
console.log(`  ${arquivos.length} arquivos, ${(zip.length / 1024 / 1024).toFixed(2)} MB` + (ignorados ? ` (${ignorados} ignorado(s))` : ""));
console.log(`  SHA-256: ${createHash("sha256").update(zip).digest("hex")}`);
console.log("  Extraia o conteúdo diretamente dentro de httpdocs no Plesk.");
