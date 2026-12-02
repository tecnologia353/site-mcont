// Leitor mínimo de TrueType: cmap 4, loca/glyf (inclui compostos), hmtx. Gera path SVG.
const fs = require("fs");
module.exports = function carregar(arquivo) {
  const b = fs.readFileSync(arquivo);
  const u16 = (o) => b.readUInt16BE(o), i16 = (o) => b.readInt16BE(o), u32 = (o) => b.readUInt32BE(o);
  const tab = {}; const n = u16(4);
  for (let i = 0; i < n; i++) { const o = 12 + i * 16; tab[b.toString("ascii", o, o + 4)] = u32(o + 8); }
  const upm = u16(tab.head + 18), locFmt = i16(tab.head + 50), nHM = u16(tab.hhea + 34);
  const loca = (g) => (locFmt ? u32(tab.loca + g * 4) : u16(tab.loca + g * 2) * 2);
  const adv = (g) => u16(tab.hmtx + Math.min(g, nHM - 1) * 4);
  // cmap formato 4
  let cm = null; const nt = u16(tab.cmap + 2);
  for (let i = 0; i < nt; i++) { const p = u16(tab.cmap + 4 + i * 8), e = u16(tab.cmap + 6 + i * 8), off = u32(tab.cmap + 8 + i * 8); if (p === 3 && e === 1) cm = tab.cmap + off; }
  const gid = (code) => {
    const segX2 = u16(cm + 6), ends = cm + 14, starts = ends + segX2 + 2, deltas = starts + segX2, ros = deltas + segX2;
    for (let i = 0; i < segX2 / 2; i++) {
      if (code <= u16(ends + i * 2)) { const s = u16(starts + i * 2); if (code < s) return 0; const ro = u16(ros + i * 2);
        if (!ro) return (code + i16(deltas + i * 2)) & 0xffff; const g = u16(ros + i * 2 + ro + (code - s) * 2); return g ? (g + i16(deltas + i * 2)) & 0xffff : 0; }
    }
    return 0;
  };
  // contornos de um glifo: lista de listas de pontos {x,y,on}
  function contornos(g, dx = 0, dy = 0) {
    const o = tab.glyf + loca(g); if (loca(g) === loca(g + 1)) return [];
    const nc = i16(o); const out = [];
    if (nc < 0) { // composto
      let p = o + 10, flags;
      do { flags = u16(p); const sub = u16(p + 2); p += 4; let a, c;
        if (flags & 1) { a = i16(p); c = i16(p + 2); p += 4; } else { a = b.readInt8(p); c = b.readInt8(p + 1); p += 2; }
        if (flags & 8) p += 2; else if (flags & 0x40) p += 4; else if (flags & 0x80) p += 8;
        out.push(...contornos(sub, dx + a, dy + c)); } while (flags & 0x20);
      return out;
    }
    const endPts = []; for (let i = 0; i < nc; i++) endPts.push(u16(o + 10 + i * 2));
    const np = endPts[nc - 1] + 1; let p = o + 10 + nc * 2; p += 2 + u16(p);
    const fl = []; while (fl.length < np) { const f = b[p++]; fl.push(f); if (f & 8) { let r = b[p++]; while (r--) fl.push(f); } }
    const xs = [], ys = []; let v = 0;
    for (const f of fl) { if (f & 2) { const d = b[p++]; v += f & 16 ? d : -d; } else if (!(f & 16)) { v += i16(p); p += 2; } xs.push(v); }
    v = 0; for (const f of fl) { if (f & 4) { const d = b[p++]; v += f & 32 ? d : -d; } else if (!(f & 32)) { v += i16(p); p += 2; } ys.push(v); }
    let s = 0; for (const e of endPts) { const c = []; for (let i = s; i <= e; i++) c.push({ x: xs[i] + dx, y: ys[i] + dy, on: fl[i] & 1 }); out.push(c); s = e + 1; }
    return out;
  }
  // path SVG para um glifo na posição (x0, base) com escala s (px por unidade)
  function path(g, x0, base, s) {
    const T = (pt) => `${(x0 + pt.x * s).toFixed(2)} ${(base - pt.y * s).toFixed(2)}`;
    let d = "";
    for (const c of contornos(g)) {
      const pts = []; // expande pontos off consecutivos
      for (let i = 0; i < c.length; i++) { const a = c[i], n2 = c[(i + 1) % c.length]; pts.push(a); if (!a.on && !n2.on) pts.push({ x: (a.x + n2.x) / 2, y: (a.y + n2.y) / 2, on: 1 }); }
      let st = pts.findIndex((q) => q.on); const seq = pts.slice(st).concat(pts.slice(0, st));
      d += `M${T(seq[0])}`;
      for (let i = 1; i <= seq.length; i++) { const q = seq[i % seq.length]; if (q.on) d += `L${T(q)}`; else { const nx = seq[(i + 1) % seq.length]; d += `Q${T(q)} ${T(nx)}`; i++; } }
      d += "Z";
    }
    return d;
  }
  const xMin = (g) => (loca(g) === loca(g + 1) ? 0 : i16(tab.glyf + loca(g) + 2));
  return { upm, gid, adv, path, xMin, capHeight: tab["OS/2"] ? i16(tab["OS/2"] + 88) : 0 };
};
