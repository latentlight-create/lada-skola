// Nahraje otázky ze Zkoušení u tabule (const ZKOUSENI v obrozeni/index.html) hlasem Zuzana z macOS.
// Spuštění z kořene Lada_skola (po změně otázek):
//   mkdir -p /tmp/hlas && node src/obrozeni-hlas/gen.mjs obrozeni/index.html obrozeni/hlas /tmp/hlas src/obrozeni-hlas/pad.py
// Název souboru = hash textu otázky (stejná funkce hlasHash je ve stránce); chybí-li soubor, stránka použije hlas prohlížeče.
import fs from 'fs'; import {execFileSync} from 'child_process';
const [,, html, outDir, tmp, pad]=process.argv;
const h=fs.readFileSync(html,'utf8'); const m=h.match(/const ZKOUSENI=(\[[\s\S]*?\]);\n/); const Z=eval(m[1]);
const hash=s=>{ let x=5381; for(const ch of s) x=((x*33)^ch.codePointAt(0))>>>0; return x.toString(36); };
fs.mkdirSync(outDir,{recursive:true});
for(const q of Z){ const t=q[0], f=hash(t), rec=t.replace('19. století','devatenáctého století');
  execFileSync('say',['-v','Zuzana','-r','165','-o',`${tmp}/${f}.aiff`,rec]);
  execFileSync('afconvert',['-f','WAVE','-d','LEI16@22050',`${tmp}/${f}.aiff`,`${tmp}/${f}.wav`]);
  execFileSync('python3',['-I',pad,`${tmp}/${f}.wav`,`${tmp}/${f}p.wav`]);
  execFileSync('afconvert',['-f','m4af','-d','aac','-b','40000',`${tmp}/${f}p.wav`,`${outDir}/${f}.m4a`]);
  console.log(f, rec); }
