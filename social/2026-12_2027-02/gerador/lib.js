// Shared shell, styles and helpers for the mstag post generator.
const fs = require('fs');
const parts = JSON.parse(fs.readFileSync(__dirname + '/parts.json', 'utf8'));

const GOOGLE = (parts.classica.match(/<span class="pc__logo">(<svg[\s\S]*?<\/svg>)<\/span>/) || [])[1];
const QR = (parts.classica.match(/<span class="pc__qr">(<svg[\s\S]*?<\/svg>)<\/span>/) || [])[1];

function plate(kind, name, extraClass = '') {
  const idx = { google: 0, instagram: 1, whatsapp: 2, multilink: 3 }[kind];
  let h = parts.plates[idx];
  if (name) h = h.replace('<div class="plate__name">Seu negócio</div>', `<div class="plate__name">${name}</div>`);
  if (extraClass) h = h.replace('class="plate ', `class="plate ${extraClass} `);
  return h;
}

function classica(tam = '10x10', cor = 'preto-azul') {
  const tall = tam === '10x15';
  return parts.classica
    .replace(/class="pc pc--square"/, `class="pc pc--${tall ? 'tall' : 'square'}"`)
    .replace(/src="[^"]+"/, `src="assets/placas/google-${tam}-${cor}.webp"`);
}

const STAR = (fill = '#FFC53D', size = 40) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24"><path d="M12 2.6l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.4l-5.8 3.1 1.1-6.5L2.6 9.4l6.5-.9z" fill="${fill}"/></svg>`;
const WAVES = (color = 'currentColor', size = 40) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2.2" stroke-linecap="round"><path d="M8 8.5a5 5 0 0 1 0 7"/><path d="M11.5 5.5a9.5 9.5 0 0 1 0 13"/><path d="M15 2.8a13.5 13.5 0 0 1 0 18.4"/></svg>`;

const CSS = `
:root{--paper:#EEF1F6;--paper-2:#E3E8F0;--ink:#0B1220;--ink-2:#1A2438;--soft:#4A5670;--line:#D3DAE6;--cobalt:#3047FF;--cobalt-2:#5B6DFF;--cobalt-soft:#E4E7FF;--signal:#FF6A3D;--gold:#FFC53D;--whats:#1FA855}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1080px;height:1350px;overflow:hidden;background:transparent}
body{font-family:Manrope,system-ui,sans-serif;-webkit-font-smoothing:antialiased;color:var(--ink)}
.s{position:relative;width:1080px;height:1350px;overflow:hidden;padding:64px 72px;display:flex;flex-direction:column}
.s.dark{background:var(--ink);color:#fff}
.s.black{background:#111214;color:#fff}
.s.cobalt{background:var(--cobalt);color:#fff}
.s.paper{background:var(--paper)}
.s.white{background:#fff}
.top{display:flex;justify-content:space-between;align-items:center;height:44px;position:relative;z-index:3}
.top img{height:38px;width:auto}
.mono{font-family:"JetBrains Mono",ui-monospace,monospace;letter-spacing:.08em;text-transform:uppercase}
.tag{font-size:19px;font-weight:500;opacity:.75}
.eb{font-family:"JetBrains Mono",monospace;font-size:21px;letter-spacing:.1em;text-transform:uppercase;color:var(--cobalt);font-weight:500;margin-top:70px;position:relative;z-index:3}
.dark .eb,.black .eb{color:#8E9BFF}
.cobalt .eb{color:#C9D0FF}
h1{font-weight:800;font-size:96px;line-height:1.02;letter-spacing:-.035em;margin-top:22px;position:relative;z-index:3;text-wrap:balance}
h1.m{font-size:82px} h1.sm{font-size:70px} h1.xl{font-size:118px}
h1 em,h2 em{font-style:normal;color:var(--cobalt)}
.dark h1 em,.black h1 em,.dark h2 em,.black h2 em{color:#7F8CFF}
.cobalt h1 em,.cobalt h2 em{color:#BFC7FF}
h2{font-weight:800;font-size:60px;line-height:1.05;letter-spacing:-.03em;position:relative;z-index:3}
.lead{font-size:31px;line-height:1.4;margin-top:26px;color:var(--soft);max-width:860px;position:relative;z-index:3;font-weight:500}
.dark .lead,.black .lead{color:rgba(255,255,255,.72)} .cobalt .lead{color:rgba(255,255,255,.85)}
.foot{margin-top:auto;display:flex;justify-content:space-between;align-items:flex-end;position:relative;z-index:3;gap:24px}
.foot .mono{font-size:18px;opacity:.7}
.chip{display:inline-flex;align-items:center;gap:10px;padding:13px 24px;border-radius:999px;font-weight:700;font-size:23px;background:#fff;color:var(--ink);white-space:nowrap}
.chip.blue{background:var(--cobalt);color:#fff}
.chip.ghost{background:transparent;border:2px solid currentColor}
.chip.dk{background:rgba(255,255,255,.08);color:#fff;border:1.5px solid rgba(255,255,255,.16)}
.card{background:#fff;border-radius:28px;box-shadow:0 30px 60px -30px rgba(11,18,32,.35)}
.dark .card.dk,.black .card.dk{background:#161E30;border:1.5px solid rgba(255,255,255,.08);box-shadow:none}
.row{display:flex;gap:20px;align-items:center}
.stars{display:flex;gap:6px}
.pc{filter:drop-shadow(0 30px 40px rgba(11,18,32,.35))}
.swipe{font-family:"JetBrains Mono",monospace;font-size:19px;letter-spacing:.1em;text-transform:uppercase;opacity:.75}
.note{font-size:19px;opacity:.6;font-weight:500}
`;

function logo(theme) {
  const f = theme === 'paper' || theme === 'white' ? 'mstag-preto-azul' : theme === 'cobalt' ? 'mstag-branco' : 'mstag-branco-azul';
  return `<img src="assets/logo/${f}.png" alt="mstag">`;
}

function slide({ theme = 'paper', tag = '', body = '', css = '' }) {
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700&family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="css/styles.css">
<style>${CSS}${css}</style></head><body>
<section class="s ${theme}"><div class="top">${logo(theme)}<span class="mono tag">${tag}</span></div>${body}</section></body></html>`;
}

module.exports = { slide, plate, classica, GOOGLE, QR, STAR, WAVES };
