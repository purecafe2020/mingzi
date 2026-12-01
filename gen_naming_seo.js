// gen_naming_seo.js — generate 16 SEO pages for Luna's Naming (type → moon phase → name suggestions)
const fs = require('fs');
const path = require('path');
const BASE = __dirname;
const html = fs.readFileSync(path.join(BASE, 'index.html'), 'utf8');

// Extract TYPES object: INTJ:{group:"...",name:"...",ph:"...",desc:"..."}
const m = html.match(/const TYPES\s*=\s*(\{[\s\S]*?\n\});/);
if (!m) { console.error('TYPES not found in index.html'); process.exit(1); }
const TYPES = eval('(' + m[1] + ')');

const outDir = path.join(BASE, 'types');
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir);
function esc(s){return String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
const DOMAIN = 'https://purecafe2020.github.io/mingzi';

function page(code, p) {
  const group = (p.group||'').split('—').pop().trim();
  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${code} Chinese Name — ${esc(p.name)} | Luna's Naming</title>
<meta name="description" content="Discover a Chinese name for ${code} (${esc(p.name)}). ${esc(p.desc)} Take the free 32-question test to find your moon phase and name.">
<link rel="canonical" href="${DOMAIN}/types/${code}.html">
<style>*{box-sizing:border-box}body{margin:0;background:#0e1430;color:#e8e6f5;font-family:Georgia,serif;line-height:1.7}.wrap{max-width:720px;margin:auto;padding:26px 20px 60px}a{color:#d9b86f}h1{font-size:30px;color:#fff}h1 small{display:block;font-size:16px;color:#d9b86f;font-weight:400}.card{background:rgba(255,255,255,.05);border:1px solid rgba(217,184,111,.25);border-radius:14px;padding:18px 22px;margin:14px 0}.cta{display:inline-block;background:#d9b86f;color:#0e1430;text-decoration:none;border-radius:30px;padding:12px 26px;font-weight:bold;margin-top:12px;font-family:system-ui}@media(max-width:600px){h1{font-size:24px}}</style>
</head><body><div class="wrap">
<p style="font-family:system-ui;font-size:13px"><a href="${DOMAIN}/">← Luna's Naming</a></p>
<h1>${code}<small>${esc(p.name)} · ${esc(p.group||'')}</small></h1>
<div class="card"><p style="font-family:system-ui">${esc(p.desc)}</p></div>
<div class="card"><h2 style="color:#d9b86f;font-size:18px">Your Chinese name, brewed by Luna</h2>
<p style="font-family:system-ui">People of the ${code} type are drawn to names with meaning and real classical roots. Take the free test to discover your moon phase (${esc(p.ph)}) and get 3 Chinese names chosen for who you are — each with pinyin and a real source from the classics.</p></div>
<a class="cta" href="${DOMAIN}/index.html">Find your Chinese name — free →</a>
<div class="card" style="font-family:system-ui;font-size:14px"><b>Other types:</b> ${Object.keys(TYPES).filter(k=>k!==code).map(k=>`<a href="${k}.html">${k}</a>`).join(' · ')}</div>
</div></body></html>`;
}
let n=0;
for (const code of Object.keys(TYPES)) { fs.writeFileSync(path.join(outDir, code+'.html'), page(code, TYPES[code]), 'utf8'); n++; }
const idx=`<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><title>Chinese Names for Every Personality Type | Luna's Naming</title><meta name="description" content="Explore Chinese name suggestions for all 16 personality types, with real classical sources."></head><body style="background:#0e1430;color:#e8e6f5;font-family:system-ui;padding:30px;max-width:760px;margin:auto"><h1>Chinese Names for Every Personality Type</h1><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px">${Object.keys(TYPES).map(k=>`<a style="color:#d9b86f;padding:12px;border:1px solid rgba(217,184,111,.25);border-radius:10px;text-decoration:none" href="types/${k}.html">${k} — ${esc(TYPES[k].name)}</a>`).join('')}</div></body></html>`;
fs.writeFileSync(path.join(BASE,'types.html'), idx, 'utf8');
console.log('generated', n, 'naming SEO pages + types.html');
