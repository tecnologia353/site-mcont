const sharp = require(process.cwd() + "/node_modules/sharp");
const [img, svgFile, out] = process.argv.slice(2);
(async () => {
  const o = await sharp(img).raw().toBuffer({ resolveWithObject: true });
  const W = o.info.width, H = o.info.height;
  const svgPng = await sharp(svgFile, { density: 72 }).png().toBuffer();
  const r = await sharp({ create: { width: W, height: H, channels: 3, background: "#ffffff" } })
    .composite([{ input: svgPng, left: 53, top: 46 }]).raw().toBuffer({ resolveWithObject: true });
  const classe = (buf, ch, i, pal) => { let best = 0, bd = 1e9; pal.forEach((a, k) => { const d = (buf[i] - a[0]) ** 2 + (buf[i + 1] - a[1]) ** 2 + (buf[i + 2] - a[2]) ** 2; if (d < bd) { bd = d; best = k; } }); return best; };
  const palO = [[255, 255, 255], [1, 46, 98], [1, 126, 200]], palR = [[255, 255, 255], [0, 48, 100], [0, 128, 200]];
  const inter = [0, 0, 0], uni = [0, 0, 0]; let dif = 0; const diff = Buffer.alloc(W * H * 3, 255);
  for (let p = 0; p < W * H; p++) {
    const a = classe(o.data, 3, p * o.info.channels, palO), b = classe(r.data, 3, p * r.info.channels, palR);
    for (const k of [1, 2]) { if (a === k && b === k) inter[k]++; if (a === k || b === k) uni[k]++; }
    if (a !== b) { dif++; const q = p * 3; if (a) { diff[q] = 230; diff[q + 1] = 40; diff[q + 2] = 40; } else { diff[q] = 40; diff[q + 1] = 160; diff[q + 2] = 40; } }
    else if (a) { const q = p * 3; diff[q] = diff[q + 1] = diff[q + 2] = 205; }
  }
  // diferenças longe da borda (vizinhança 3x3 do original toda da mesma classe)
  const cO = new Uint8Array(W*H), cR = new Uint8Array(W*H);
  for (let p=0;p<W*H;p++){cO[p]=classe(o.data,3,p*o.info.channels,palO);cR[p]=classe(r.data,3,p*r.info.channels,palR);}
  let reais=0; const lista=[];
  for (let y=1;y<H-1;y++) for (let x=1;x<W-1;x++){const p=y*W+x; if(cO[p]===cR[p])continue; let borda=false; for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){if(cO[p+dy*W+dx]!==cO[p]||cR[p+dy*W+dx]!==cR[p])borda=true;} if(!borda){reais++; if(lista.length<15)lista.push(x+","+y);}}
  console.log("diferenças fora da borda:", reais, lista.join(" "));
  console.log("IoU marinho", (inter[1] / uni[1] * 100).toFixed(2) + "%", "| IoU azul", (inter[2] / uni[2] * 100).toFixed(2) + "%", "| pixels diferentes", dif, "de", W * H);
  await sharp(diff, { raw: { width: W, height: H, channels: 3 } }).resize(W * 2, H * 2, { kernel: "nearest" }).png().toFile(out);
})();
