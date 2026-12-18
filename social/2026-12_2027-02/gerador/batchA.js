const { slide, plate, classica, GOOGLE, STAR, WAVES } = require('./lib.js');

const posts = [];

/* 01 · 19/12 · Amigo secreto ------------------------------------------------ */
posts.push({
  id: '01-amigo-secreto', date: '2026-12-19T10:00:00',
  slides: [slide({
    theme: 'cobalt', tag: 'Amigo secreto',
    css: `
    .photo{position:absolute;right:72px;bottom:150px;width:560px;height:560px;border-radius:36px;overflow:hidden;box-shadow:0 40px 80px -30px rgba(0,0,0,.55);transform:rotate(3deg)}
    .photo img{width:100%;height:100%;object-fit:cover}
    .gtag{position:absolute;left:72px;bottom:250px;width:330px;background:#fff;color:var(--ink);border-radius:22px 22px 22px 22px;padding:34px 30px 30px;transform:rotate(-6deg);box-shadow:0 30px 50px -20px rgba(0,0,0,.45);z-index:4}
    .gtag:before{content:"";position:absolute;top:18px;left:50%;width:22px;height:22px;margin-left:-11px;border-radius:50%;background:var(--cobalt);box-shadow:inset 0 0 0 6px #fff, 0 0 0 2px #D3DAE6}
    .gtag .k{font-family:"JetBrains Mono",monospace;font-size:16px;letter-spacing:.1em;text-transform:uppercase;color:var(--soft);margin-top:22px}
    .gtag .v{font-size:30px;font-weight:800;letter-spacing:-.02em;line-height:1.15;margin-top:4px}
    .gtag .p{margin-top:18px;padding-top:16px;border-top:2px dashed #D3DAE6;font-size:44px;font-weight:800;letter-spacing:-.03em;color:var(--cobalt)}
    .gtag .p small{display:block;font-size:17px;color:var(--soft);font-weight:600;letter-spacing:0}
    .string{position:absolute;left:236px;bottom:560px;width:3px;height:220px;background:rgba(255,255,255,.55);transform:rotate(-14deg);transform-origin:bottom;z-index:3}
    .ribbon-v{position:absolute;right:0;top:0;bottom:0;width:70px;background:rgba(255,255,255,.08)}
    `,
    body: `
    <div class="ribbon-v"></div>
    <p class="eb">Presente para quem tem negócio</p>
    <h1 class="m">Tirou alguém<br>que empreende?<br><em>Presente resolvido.</em></h1>
    <div class="string"></div>
    <div class="gtag">
      <div class="k">Para</div><div class="v">quem vive pedindo avaliação</div>
      <div class="k">Presente</div><div class="v">Cartão NFC Google + base de madeira</div>
      <div class="p">R$ 19,90<small>+ frete pelo CEP</small></div>
    </div>
    <div class="photo"><img src="assets/cartao/cartao-google-preto-suporte.webp"></div>
    <div class="foot"><span class="mono">Pergunte o prazo no WhatsApp</span><span class="mono">mstag.com.br</span></div>`
  })],
  caption: `Tirou no amigo secreto alguém que tem negócio próprio? 🎁

O Cartão NFC Avaliação Google custa R$ 19,90 e já vem com a base de madeira. Um toque do celular abre a tela de estrelas do perfil no Google, e o presente fica trabalhando no balcão o ano inteiro.

🖤🤍 Dupla face: preta de um lado, branca do outro
🪵 Base de madeira inclusa
🔗 Chega com o link do perfil gravado

Você só precisa do nome do negócio de quem vai ganhar, para a gente achar o link do perfil.
⏱️ Produção em até 3 dias úteis + frete calculado pelo CEP. Antes de pedir, pergunte no WhatsApp (41) 98469-9726 se chega a tempo da sua troca.

👉 Link na bio.

#amigosecreto #presentedenatal #empreendedorismo #avaliacaogoogle #cartaonfc #mstag`
});

/* 02 · 22/12 · Horário especial de feriado ---------------------------------- */
const hrsCss = `
.hours{margin-top:64px;padding:40px 44px;width:100%}
.hours .h{display:flex;justify-content:space-between;align-items:center;font-size:24px;font-weight:700;padding-bottom:22px;border-bottom:2px solid var(--line)}
.hours .h span{font-family:"JetBrains Mono",monospace;font-size:17px;letter-spacing:.08em;text-transform:uppercase;color:var(--cobalt);font-weight:500}
.hr{display:grid;grid-template-columns:230px 1fr auto;align-items:center;padding:34px 0;border-bottom:1.5px solid #EDF0F5;font-size:32px;font-weight:600}
.hr:last-child{border:0;padding-bottom:0}
.hr b{font-weight:800}
.hr .d{font-family:"JetBrains Mono",monospace;font-size:25px;color:var(--soft);font-weight:500}
.pill{font-size:22px;font-weight:800;padding:10px 20px;border-radius:999px;background:var(--cobalt-soft);color:var(--cobalt)}
.pill.off{background:#FFE7DF;color:#D2491F}
`;
posts.push({
  id: '02-horario-feriado', date: '2026-12-22T10:00:00',
  slides: [
    slide({
      theme: 'dark', tag: '01 / 03', css: hrsCss + `.dark .card{background:#fff;color:var(--ink)}`,
      body: `
      <p class="eb">Perfil da empresa no Google · feriados</p>
      <h1 class="m">Vai mudar o horário no fim de ano? <em>Avise o Google antes do cliente.</em></h1>
      <div class="card hours">
        <div class="h">Horário especial <span>Exemplo</span></div>
        <div class="hr"><b>Qui · 24/12</b><span class="d">08:00 – 14:00</span><span class="pill">Horário reduzido</span></div>
        <div class="hr"><b>Sex · 25/12</b><span class="d">—</span><span class="pill off">Fechado</span></div>
        <div class="hr"><b>Qui · 31/12</b><span class="d">08:00 – 14:00</span><span class="pill">Horário reduzido</span></div>
        <div class="hr"><b>Sex · 01/01</b><span class="d">—</span><span class="pill off">Fechado</span></div>
      </div>
      <div class="foot"><span class="swipe">Deslize para ver como →</span></div>`
    }),
    slide({
      theme: 'paper', tag: '02 / 03',
      css: `
      .steps{margin-top:60px;display:flex;flex-direction:column;gap:22px}
      .st{display:grid;grid-template-columns:88px 1fr;gap:28px;align-items:start;padding:34px 36px}
      .st .n{width:88px;height:88px;border-radius:24px;background:var(--cobalt);color:#fff;display:grid;place-items:center;font-size:40px;font-weight:800}
      .st h3{font-size:34px;font-weight:800;letter-spacing:-.02em}
      .st p{font-size:25px;color:var(--soft);margin-top:6px;line-height:1.4;font-weight:500}
      .st b{color:var(--ink)}`,
      body: `
      <p class="eb">Passo a passo</p>
      <h1 class="sm">Como colocar o horário especial</h1>
      <div class="steps">
        <div class="card st"><div class="n">1</div><div><h3>Abra o seu perfil</h3><p>Entre na conta do Google que administra o negócio e busque o nome dele.</p></div></div>
        <div class="card st"><div class="n">2</div><div><h3>Editar perfil → Horário</h3><p>Procure a opção <b>Horário especial</b>.</p></div></div>
        <div class="card st"><div class="n">3</div><div><h3>Adicione cada data</h3><p>Coloque o horário do dia ou marque <b>Fechado</b>. Repita para cada feriado.</p></div></div>
        <div class="card st"><div class="n">4</div><div><h3>Salve e confira</h3><p>Pesquise o seu negócio e veja se o horário novo aparece.</p></div></div>
      </div>
      <div class="foot"><span class="note">Os nomes dos menus podem variar um pouco entre celular e computador.</span></div>`
    }),
    slide({
      theme: 'cobalt', tag: '03 / 03',
      css: `
      .door{margin-top:70px;display:grid;grid-template-columns:1fr 1fr;gap:24px}
      .door .card{padding:48px 40px;color:var(--ink);min-height:600px;display:flex;flex-direction:column}
      .door .k{font-family:"JetBrains Mono",monospace;font-size:17px;letter-spacing:.1em;text-transform:uppercase;font-weight:500}
      .door .bad .k{color:#D2491F}.door .good .k{color:var(--cobalt)}
      .door h3{font-size:44px;font-weight:800;letter-spacing:-.02em;margin-top:14px;line-height:1.12}
      .door p{font-size:28px;color:var(--soft);margin-top:14px;line-height:1.4;font-weight:500}
      .door .stars{margin-top:auto}`,
      body: `
      <p class="eb">Por que vale os 5 minutos</p>
      <h1 class="m">Porta fechada sem aviso <em>vira estrela a menos.</em></h1>
      <div class="door">
        <div class="card bad"><div class="k">Sem aviso</div><h3>O cliente dá de cara com a porta fechada.</h3><p>E é bem esse que costuma lembrar de avaliar.</p><div class="stars">${STAR('#FFC53D', 38)}${STAR('#E3E8F0', 38)}${STAR('#E3E8F0', 38)}${STAR('#E3E8F0', 38)}${STAR('#E3E8F0', 38)}</div></div>
        <div class="card good"><div class="k">Com aviso</div><h3>O cliente se planeja e volta no dia certo.</h3><p>E aí a plaquinha no caixa pede a avaliação por você.</p><div class="stars">${STAR('#FFC53D', 38).repeat(5)}</div></div>
      </div>
      <div class="foot"><span class="mono">Salve para o próximo feriado</span><span class="mono">mstag.com.br</span></div>`
    }),
  ],
  caption: `Vai fechar mais cedo no dia 24 ou não abre no dia 1º? Avise o Google antes do cliente 📅

No Perfil da Empresa no Google existe o "Horário especial": você coloca o horário de cada feriado e o Google mostra para quem pesquisar o seu negócio. O horário normal da semana continua igual.

1️⃣ Abra o seu perfil, logado na conta que administra o negócio
2️⃣ Editar perfil → Horário → Horário especial
3️⃣ Adicione cada data com o horário ou marque "Fechado"
4️⃣ Salve e pesquise o seu negócio para conferir

Leva 5 minutos e evita o cliente dando de cara com a porta fechada. 🚪

📌 Salve para usar no Carnaval também.

#googlemeunegocio #perfildaempresa #horariodefimdeano #dicasdenegocio #comerciolocal #mstag`
});

/* 03 · 24/12 · Feliz Natal --------------------------------------------------- */
function tree() {
  const rows = [1, 2, 3, 4, 5, 6, 7];
  let html = '';
  rows.forEach((n, r) => {
    html += `<div class="tr">`;
    for (let i = 0; i < n; i++) {
      const lit = (r * 7 + i * 3) % 5 === 0;
      html += `<span class="tk ${lit ? 'lit' : ''}">${STAR(lit ? '#FFC53D' : '#3047FF', 54)}</span>`;
    }
    html += `</div>`;
  });
  return html;
}
posts.push({
  id: '03-natal', date: '2026-12-24T10:00:00',
  slides: [slide({
    theme: 'dark', tag: '24 · 12 · 2026',
    css: `
    .s.dark{background:radial-gradient(120% 80% at 50% 100%,#17246B 0%,#0B1220 60%)}
    .snow{position:absolute;inset:0;background-image:radial-gradient(circle,rgba(255,255,255,.5) 1.4px,transparent 1.6px),radial-gradient(circle,rgba(255,255,255,.25) 1px,transparent 1.2px);background-size:90px 90px,53px 53px;background-position:0 0,20px 30px;opacity:.55}
    .treewrap{position:absolute;left:0;right:0;top:300px;display:flex;flex-direction:column;align-items:center;gap:4px}
    .topstar{filter:drop-shadow(0 0 30px rgba(255,197,61,.9));margin-bottom:6px}
    .tr{display:flex;gap:8px}
    .tk{display:block;opacity:.95}
    .tk.lit{filter:drop-shadow(0 0 14px rgba(255,197,61,.85))}
    .trunk{width:60px;height:46px;border-radius:8px;background:#5B6DFF;margin-top:8px;display:grid;place-items:center;color:#fff}
    .msg{position:absolute;left:72px;right:72px;bottom:110px;text-align:center;z-index:3}
    .msg h1{font-size:120px;margin:0}
    .msg p{font-size:30px;color:rgba(255,255,255,.78);margin-top:18px;line-height:1.4;font-weight:500}
    .sign{position:absolute;bottom:56px;left:0;right:0;text-align:center;font-family:"JetBrains Mono",monospace;font-size:18px;letter-spacing:.12em;text-transform:uppercase;color:#8E9BFF}
    `,
    body: `
    <div class="snow"></div>
    <div class="treewrap"><div class="topstar">${STAR('#FFC53D', 96)}</div>${tree()}<div class="trunk">${WAVES('#fff', 30)}</div></div>
    <div class="msg"><h1>Feliz <em>Natal.</em></h1><p>Que a sua casa fique cheia de gente querida,<br>e o seu balcão, de clientes felizes.</p></div>
    <div class="sign">Com carinho, equipe mstag</div>`
  })],
  caption: `Feliz Natal! 🎄⭐

Hoje a gente não vai falar de plaquinha. Só agradecer.

A cada negócio que confiou na mstag em 2026, a cada pedido que chegou pelo WhatsApp e a cada mensagem de "chegou e já funcionou": muito obrigado. Vocês fizeram o nosso ano. 💙

Que a sua noite seja cheia de gente querida, e o seu 2027, de clientes felizes.

Boas festas,
equipe mstag ✨

#feliznatal #natal2026 #boasfestas #pequenosnegocios #empreendedorismo #mstag`
});

/* 04 · 28/12 · Retrospectiva 2026 ------------------------------------------- */
posts.push({
  id: '04-retrospectiva', date: '2026-12-28T10:00:00',
  slides: [
    slide({
      theme: 'black', tag: '01 / 03',
      css: `
      .big{position:absolute;left:50px;right:0;bottom:170px;font-size:430px;font-weight:800;letter-spacing:-.07em;line-height:.8;color:transparent;-webkit-text-stroke:3px rgba(127,140,255,.55)}
      .big b{color:var(--cobalt);-webkit-text-stroke:0}`,
      body: `
      <p class="eb">Retrospectiva</p>
      <h1 class="xl">O nosso<br>ano em<br><em>6 toques.</em></h1>
      <div class="big">202<b>6</b></div>
      <div class="foot"><span class="swipe">Deslize →</span><span class="mono">mstag</span></div>`
    }),
    slide({
      theme: 'paper', tag: '02 / 03',
      css: `
      .grid{margin-top:54px;display:grid;grid-template-columns:1fr 1fr;gap:22px}
      .it{padding:34px 32px;min-height:276px;display:flex;flex-direction:column}
      .it .n{font-family:"JetBrains Mono",monospace;font-size:18px;color:var(--cobalt);letter-spacing:.1em;font-weight:700}
      .it h3{font-size:34px;font-weight:800;letter-spacing:-.025em;margin-top:auto;line-height:1.1}
      .it p{font-size:22px;color:var(--soft);margin-top:10px;line-height:1.38;font-weight:500}
      .it.hl{background:var(--cobalt);color:#fff}.it.hl .n{color:#C9D0FF}.it.hl p{color:rgba(255,255,255,.8)}
      .it.dk{background:var(--ink);color:#fff}.it.dk .n{color:#8E9BFF}.it.dk p{color:rgba(255,255,255,.7)}`,
      body: `
      <p class="eb">O que chegou por aqui em 2026</p>
      <h1 class="sm">Seis novidades, um balcão mais esperto.</h1>
      <div class="grid">
        <div class="card it"><span class="n">01</span><h3>Cartão NFC com base de madeira</h3><p>Dupla face, por R$ 19,90.</p></div>
        <div class="card it hl"><span class="n">02</span><h3>Linha Clássica</h3><p>2 tamanhos, 3 cores e QR dinâmico.</p></div>
        <div class="card it dk"><span class="n">03</span><h3>Display multi-link</h3><p>Cardápio, Wi-Fi, Pix e redes numa placa.</p></div>
        <div class="card it"><span class="n">04</span><h3>Kit Negócio</h3><p>Google + Instagram + WhatsApp.</p></div>
        <div class="card it"><span class="n">05</span><h3>Catálogo com prévia 3D</h3><p>Veja a plaquinha antes de pedir.</p></div>
        <div class="card it hl"><span class="n">06</span><h3>Revenda com painel</h3><p>Lotes a partir de 6 unidades.</p></div>
      </div>`
    }),
    slide({
      theme: 'cobalt', tag: '03 / 03',
      css: `
      .opts{margin-top:80px;display:flex;flex-wrap:wrap;gap:16px}
      .opts .chip{font-size:34px;padding:24px 36px}
      .cm{margin-top:auto;background:#fff;color:var(--ink);border-radius:30px;padding:30px 34px;display:flex;gap:22px;align-items:center;position:relative;z-index:3}
      .cm .av{width:70px;height:70px;border-radius:50%;background:var(--cobalt-soft);display:grid;place-items:center;color:var(--cobalt);flex:none}
      .cm b{font-size:24px}.cm p{font-size:26px;color:var(--soft);font-weight:500;margin-top:2px}`,
      body: `
      <p class="eb">Agora é com você</p>
      <h1 class="m">O que você quer ver na mstag em <em>2027?</em></h1>
      <div class="opts">
        <span class="chip">💬 Mais dicas de Google</span><span class="chip">🎨 Novas cores</span>
        <span class="chip">📐 Novos tamanhos</span><span class="chip">☕ Ideias para restaurante</span>
        <span class="chip">📸 Histórias de clientes</span><span class="chip">🤝 Revenda</span>
      </div>
      <div class="cm"><div class="av">${WAVES('#3047FF', 36)}</div><div><b>Comenta aqui embaixo</b><p>A gente lê tudo e monta o 2027 com isso.</p></div></div>`
    }),
  ],
  caption: `2026 foi o primeiro ano da mstag por aqui, e foi cheio 🗓️

O que chegou ao longo do ano:
💳 Cartão NFC dupla face com base de madeira
⭐ Linha Clássica, em 2 tamanhos e 3 cores, com QR dinâmico
🍽️ Display de mesa multi-link
📦 Kit Negócio: Google + Instagram + WhatsApp
👀 Catálogo com prévia em 3D
🤝 Programa de revenda com painel próprio

E agora a pergunta é sua: o que você quer ver por aqui em 2027? Mais dicas de Google, ideias para restaurante, histórias de clientes, novas cores? Comenta 👇 A gente lê tudo.

#retrospectiva2026 #mstag #plaquinhanfc #empreendedorismo #pequenosnegocios`
});

/* 05 · 31/12 · Feliz 2027 ---------------------------------------------------- */
function burst(cx, cy, r, color, n = 14) {
  let s = '';
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const x1 = cx + Math.cos(a) * r * 0.35, y1 = cy + Math.sin(a) * r * 0.35;
    const x2 = cx + Math.cos(a) * r, y2 = cy + Math.sin(a) * r;
    s += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="5" stroke-linecap="round"/>`;
    s += `<circle cx="${(cx + Math.cos(a) * r * 1.12).toFixed(1)}" cy="${(cy + Math.sin(a) * r * 1.12).toFixed(1)}" r="5" fill="${color}"/>`;
  }
  return s;
}
function arcs(cx, cy, color) {
  return [90, 140, 190].map((r, i) => `<path d="M ${cx - r * 0.7} ${cy - r * 0.7} A ${r} ${r} 0 0 1 ${cx - r * 0.7} ${cy + r * 0.7}" transform="rotate(180 ${cx} ${cy})" fill="none" stroke="${color}" stroke-width="10" stroke-linecap="round" opacity="${1 - i * 0.25}"/>`).join('');
}
posts.push({
  id: '05-ano-novo', date: '2026-12-31T11:00:00',
  slides: [slide({
    theme: 'black', tag: '31 · 12 → 01 · 01',
    css: `
    .s.black{background:radial-gradient(90% 60% at 50% 30%,#1B2366 0%,#0A0C12 70%)}
    .fx{position:absolute;inset:0;z-index:1}
    .cnt{position:absolute;left:0;right:0;top:420px;text-align:center;z-index:3}
    .cnt .y{font-size:300px;font-weight:800;letter-spacing:-.07em;line-height:.9}
    .cnt .y em{font-style:normal;color:var(--cobalt-2)}
    .cnt h1{font-size:76px;margin-top:20px}
    .wish{position:absolute;left:96px;right:96px;bottom:120px;display:flex;justify-content:center;gap:16px;flex-wrap:wrap;z-index:3}
    .sign{position:absolute;bottom:56px;left:0;right:0;text-align:center;font-family:"JetBrains Mono",monospace;font-size:18px;letter-spacing:.12em;text-transform:uppercase;color:#8E9BFF;z-index:3}
    `,
    body: `
    <svg class="fx" viewBox="0 0 1080 1350">
      ${burst(210, 300, 120, '#FFC53D', 16)}${burst(880, 250, 150, '#5B6DFF', 18)}${burst(900, 1000, 90, '#FFFFFF', 12)}${burst(170, 980, 70, '#FF6A3D', 12)}
      
    </svg>
    <div class="cnt"><div class="y">202<em>7</em></div><h1>Feliz ano novo.</h1></div>
    <div class="wish"><span class="chip dk">⭐ mais estrelas</span><span class="chip dk">📸 mais seguidores</span><span class="chip dk">💬 mais conversas</span><span class="chip dk">🙏 menos "faço em casa"</span></div>
    <div class="sign">Equipe mstag</div>`
  })],
  caption: `Feliz 2027! 🥂✨

Que o ano novo venha com mais estrelas no Google, mais seguidores que já são clientes, mais conversas no WhatsApp e muito menos "depois eu avalio" 😄

Obrigado por fechar 2026 com a gente. Em janeiro tem mais dica, mais novidade e o mesmo atendimento de sempre no WhatsApp.

Um ótimo ano para você e para o seu negócio 💙
equipe mstag

#felizanonovo #feliz2027 #reveillon #empreendedorismo #pequenosnegocios #mstag`
});

/* 06 · 02/01 · Meta de 2027 -------------------------------------------------- */
posts.push({
  id: '06-meta-2027', date: '2027-01-02T10:00:00',
  slides: [slide({
    theme: 'paper', tag: 'Metas 2027',
    css: `
    .list{margin-top:56px;padding:12px 40px}
    .li{display:grid;grid-template-columns:56px 1fr 150px;gap:26px;align-items:center;padding:28px 0;border-bottom:1.5px solid #EDF0F5}
    .li:last-child{border:0}
    .box{width:56px;height:56px;border-radius:14px;border:3px solid #C5CDDB}
    .li.on .box{background:var(--cobalt);border-color:var(--cobalt);display:grid;place-items:center}
    .li h3{font-size:34px;font-weight:800;letter-spacing:-.02em}
    .li p{font-size:22px;color:var(--soft);margin-top:4px;font-weight:500}
    .li .pl{width:150px}
    `,
    body: `
    <p class="eb">Começo de ano</p>
    <h1 class="m">Qual é a meta do seu balcão em <em>2027?</em></h1>
    <div class="card list">
      <div class="li on"><div class="box"><svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7"/></svg></div><div><h3>Mais avaliações no Google</h3><p>Quem procura "perto de mim" olha as estrelas.</p></div><div class="pl">${plate('google', 'Seu negócio')}</div></div>
      <div class="li"><div class="box"></div><div><h3>Mais seguidores no Instagram</h3><p>Seguidor que já entrou na loja vale ouro.</p></div><div class="pl">${plate('instagram', 'Seu negócio')}</div></div>
      <div class="li"><div class="box"></div><div><h3>Mais conversas no WhatsApp</h3><p>Pedido, orçamento e agendamento num toque.</p></div><div class="pl">${plate('whatsapp', 'Seu negócio')}</div></div>
    </div>
    <div class="foot"><span class="mono">Comenta 1, 2 ou 3 👇</span><span class="mono">mstag.com.br</span></div>`
  })],
  caption: `Ano novo, meta nova. Qual é a do seu balcão em 2027? 🎯

1️⃣ Mais avaliações no Google
2️⃣ Mais seguidores no Instagram
3️⃣ Mais conversas no WhatsApp

Comenta o número 👇 Nas próximas semanas a gente traz dica para cada uma.

E se quiser começar a meta já com uma ajuda no balcão: as plaquinhas Linha Tech de Google, Instagram e WhatsApp saem por R$ 79,99 cada, ou as três no Kit Negócio por R$ 189,00. Frete calculado pelo CEP.

👉 Link na bio.

#metas2027 #planejamento #empreendedorismo #avaliacaogoogle #instagramparanegocios #whatsappbusiness #mstag`
});

module.exports = posts;
