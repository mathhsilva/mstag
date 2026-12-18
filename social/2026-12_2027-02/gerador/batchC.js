const { slide, plate, classica, GOOGLE, STAR, WAVES } = require('./lib.js');
const posts = [];

/* 14 · 21/01 · 5 fotos do perfil no Google ---------------------------------- */
const ICO = {
  loja: '<path d="M4 10v10h16V10M3 10l2-6h14l2 6M3 10h18M9 20v-6h6v6"/>',
  sala: '<path d="M4 20V9l8-5 8 5v11M9 20v-5h6v5"/>',
  prato: '<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="3.5"/>',
  equipe: '<circle cx="8" cy="9" r="3"/><circle cx="16.5" cy="9" r="2.5"/><path d="M3 19c.5-3 2.6-5 5-5s4.5 2 5 5M14 15.5c2.6-.6 5.4.9 6 3.5"/>',
  balcao: '<rect x="3" y="11" width="18" height="9" rx="1.5"/><path d="M7 11V6h10v5"/>',
};
const ico = (k, c = '#3047FF') => `<svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${ICO[k]}</svg>`;
posts.push({
  id: '14-fotos-perfil-google', date: '2027-01-21T10:00:00',
  slides: [
    slide({
      theme: 'cobalt', tag: '01 / 03',
      css: `
      .frames{position:absolute;left:72px;right:72px;bottom:150px;height:520px;z-index:2}
      .fr{position:absolute;background:#fff;border-radius:22px;padding:14px;box-shadow:0 30px 60px -25px rgba(0,0,0,.5)}
      .fr div{width:100%;height:100%;border-radius:12px;background:var(--cobalt-soft);display:grid;place-items:center}
      .fr span{position:absolute;bottom:-46px;left:0;right:0;text-align:center;font-family:"JetBrains Mono",monospace;font-size:16px;letter-spacing:.1em;text-transform:uppercase;color:#DDE1FF}`,
      body: `
      <p class="eb">Perfil da empresa no Google</p>
      <h1>5 fotos que todo perfil <em>deveria ter.</em></h1>
      <div class="frames">
        <div class="fr" style="left:0;top:90px;width:300px;height:300px;transform:rotate(-7deg)"><div>${ico('loja')}</div></div>
        <div class="fr" style="left:330px;top:30px;width:290px;height:350px;transform:rotate(3deg)"><div>${ico('prato')}</div></div>
        <div class="fr" style="right:0;top:110px;width:300px;height:300px;transform:rotate(8deg)"><div>${ico('equipe')}</div></div>
      </div>
      <div class="foot"><span class="swipe">Deslize →</span><span class="mono">Salve para fazer hoje</span></div>`
    }),
    slide({
      theme: 'paper', tag: '02 / 03',
      css: `
      .ph{margin-top:44px;display:flex;flex-direction:column;gap:16px}
      .ph .card{display:grid;grid-template-columns:86px 1fr;gap:26px;align-items:center;padding:26px 32px}
      .ph .ic{width:86px;height:86px;border-radius:22px;background:var(--cobalt-soft);display:grid;place-items:center}
      .ph h3{font-size:32px;font-weight:800;letter-spacing:-.02em}
      .ph h3 small{font-family:"JetBrains Mono",monospace;font-size:17px;color:var(--cobalt);margin-right:12px;font-weight:700}
      .ph p{font-size:23px;color:var(--soft);margin-top:4px;line-height:1.35;font-weight:500}
      .tip{margin-top:22px;display:flex;gap:12px;flex-wrap:wrap}
      .tip .chip{font-size:20px;padding:11px 18px;background:var(--ink);color:#fff}`,
      body: `
      <p class="eb">A lista</p>
      <h1 class="sm">Uma de cada:</h1>
      <div class="ph">
        <div class="card"><div class="ic">${ico('loja')}</div><div><h3><small>01</small>Fachada</h3><p>Para o cliente reconhecer a porta quando chegar.</p></div></div>
        <div class="card"><div class="ic">${ico('sala')}</div><div><h3><small>02</small>Ambiente por dentro</h3><p>Mostra o clima do lugar antes da visita.</p></div></div>
        <div class="card"><div class="ic">${ico('prato')}</div><div><h3><small>03</small>O que você mais vende</h3><p>O prato, o corte, o produto campeão.</p></div></div>
        <div class="card"><div class="ic">${ico('equipe')}</div><div><h3><small>04</small>Equipe trabalhando</h3><p>Gente de verdade passa confiança.</p></div></div>
        <div class="card"><div class="ic">${ico('balcao')}</div><div><h3><small>05</small>Balcão ou atendimento</h3><p>Onde a experiência acontece.</p></div></div>
      </div>
      <div class="tip"><span class="chip">☀️ Luz natural</span><span class="chip">📐 Celular na horizontal</span><span class="chip">🚫 Sem filtro pesado</span></div>`
    }),
    slide({
      theme: 'dark', tag: '03 / 03',
      css: `
      .duo{margin-top:auto;display:grid;grid-template-columns:1fr 1fr;gap:22px;margin-bottom:30px}
      .duo .card{padding:38px 36px;min-height:360px;display:flex;flex-direction:column}
      .duo .k{font-family:"JetBrains Mono",monospace;font-size:17px;letter-spacing:.1em;text-transform:uppercase;font-weight:700}
      .duo h3{font-size:42px;font-weight:800;letter-spacing:-.025em;margin-top:auto;line-height:1.08}
      .duo .a{background:#161E30;color:#fff;border:1.5px solid rgba(255,255,255,.1)}.duo .a .k{color:#8E9BFF}
      .duo .b{background:var(--cobalt);color:#fff}.duo .b .k{color:#C9D0FF}`,
      body: `
      <p class="eb">Resumo</p>
      <h1 class="m">Foto chama o clique. <em>Avaliação fecha a escolha.</em></h1>
      <div class="duo">
        <div class="card a"><span class="k">Fotos</span>${ico('loja', '#8E9BFF')}<h3>Você tira hoje, em 15 minutos.</h3></div>
        <div class="card b"><span class="k">Avaliações</span><div class="stars">${STAR('#FFC53D', 44).repeat(5)}</div><h3>A plaquinha pede todo dia, no caixa.</h3></div>
      </div>
      <div class="foot"><span class="mono">Placas a partir de R$ 79,99</span><span class="mono">mstag.com.br</span></div>`
    }),
  ],
  caption: `Seu perfil no Google tem foto? E ela mostra o seu negócio como ele é hoje? 📸

Quem pesquisa "perto de mim" olha as fotos antes de decidir. Uma de cada já muda o perfil:

1️⃣ Fachada: para o cliente reconhecer a porta quando chegar
2️⃣ Ambiente por dentro: mostra o clima do lugar
3️⃣ O que você mais vende: o prato, o corte, o produto campeão
4️⃣ Equipe trabalhando: gente de verdade passa confiança
5️⃣ Balcão ou atendimento: onde a experiência acontece

☀️ Luz natural, 📐 celular na horizontal, 🚫 sem filtro pesado.

As fotos você tira hoje, em 15 minutos. As avaliações vêm com o tempo, e a plaquinha no caixa pede por você todo dia.

📌 Salve e faça ainda esta semana.

#googlemeunegocio #perfildaempresa #fotografiaparanegocios #marketinglocal #dicasdenegocio #mstag`
});

/* 15 · 23/01 · Verão: mesa cheia (display multi-link) ------------------------ */
posts.push({
  id: '15-verao-mesa', date: '2027-01-23T10:00:00',
  slides: [slide({
    theme: 'cobalt', tag: 'Restaurantes · bares · cafés',
    css: `
    .s.cobalt{background:linear-gradient(180deg,#3047FF 0%,#2236D8 100%)}
    .sun{position:absolute;right:-160px;top:-160px;width:560px;height:560px;border-radius:50%;background:radial-gradient(circle,#FFC53D 0%,rgba(255,197,61,.0) 65%);opacity:.55;z-index:1}
    .table{position:absolute;left:0;right:0;bottom:0;height:300px;background:#E9D9BF;z-index:1;border-top:10px solid #D9C3A0}
    .ml{position:absolute;left:90px;bottom:170px;width:380px;z-index:3;filter:drop-shadow(0 40px 40px rgba(0,0,0,.35))}
    .ml .plate{background:rgba(255,255,255,.92)}
    .side{position:absolute;right:72px;bottom:330px;width:470px;display:flex;flex-direction:column;gap:16px;z-index:3}
    .side .card{display:flex;align-items:center;gap:20px;padding:22px 26px;color:var(--ink)}
    .side .ok{width:46px;height:46px;border-radius:50%;background:var(--cobalt);display:grid;place-items:center;flex:none}
    .side b{font-size:27px;font-weight:800;letter-spacing:-.01em}
    .side small{display:block;font-size:20px;color:var(--soft);font-weight:500}
    .glass{position:absolute;right:120px;bottom:120px;width:120px;height:170px;border-radius:12px 12px 40px 40px;background:linear-gradient(180deg,rgba(255,255,255,.35),rgba(255,197,61,.85));border:4px solid rgba(255,255,255,.7);z-index:2}
    .foot{color:var(--ink)}
    `,
    body: `
    <div class="sun"></div>
    <p class="eb">Verão</p>
    <h1 class="m">Mesa cheia, garçom correndo. <em>A placa atende junto.</em></h1>
    <div class="side">
      <div class="card"><span class="ok">${WAVES('#fff', 26)}</span><div><b>Cardápio</b><small>sem esperar o garçom</small></div></div>
      <div class="card"><span class="ok">${WAVES('#fff', 26)}</span><div><b>Wi-Fi</b><small>com "Copiar senha"</small></div></div>
      <div class="card"><span class="ok">${WAVES('#fff', 26)}</span><div><b>Pix</b><small>com "Copiar chave Pix"</small></div></div>
      <div class="card"><span class="ok">${WAVES('#fff', 26)}</span><div><b>Instagram e Google</b><small>para seguir e avaliar</small></div></div>
    </div>
    <div class="table"></div>
    <div class="ml">${plate('multilink', 'Seu Bar')}</div>
    <div class="foot"><span class="mono">Display multi-link · R$ 89,99</span><span class="mono">mstag.com.br</span></div>`
  })],
  caption: `Verão é mesa cheia e garçom correndo de um lado para o outro ☀️🍹

Enquanto a equipe leva os pedidos, o display de mesa multi-link atende as perguntas de sempre. O cliente aproxima o celular ou aponta a câmera e abre uma página com:

📋 Cardápio
📶 Wi-Fi, com botão "Copiar senha"
💠 Pix, com botão "Copiar chave Pix"
📸 Instagram e ⭐ avaliação no Google

Mudou o cardápio de verão ou um preço? Você troca o link na página, sem trocar a placa.

ℹ️ A senha do Wi-Fi e a chave Pix que você colocar ficam visíveis para quem abrir a página. O display abre os links que você já tem e não é sistema de pedidos nem de pagamento.

📐 10 × 15 cm, em pé · R$ 89,99 + frete pelo CEP
👉 Link na bio.

#verao #restaurante #bar #cafeteria #cardapiodigital #nfc #mstag`
});

/* 16 · 26/01 · Revenda: renda extra em 2027 (mock do painel) ---------------- */
const panel = `
<div class="mkphone"><div class="mkscr">
  <div class="ab"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#0B1220" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h10"/></svg><img src="assets/logo/mstag-preto-azul.png"><span></span></div>
  <div class="in">
    <div class="hi">Olá, Revenda.</div>
    <div class="sub">Suas vendas, seu estoque e os clientes que precisam de atenção.</div>
    <div class="btns"><span class="b1">Relatório</span><span class="b2">${WAVES('#fff', 22)} Ativar placa</span></div>
    <div class="tabs"><span>7 dias</span><span>30 dias</span><span class="on">Este mês</span></div>
    <div class="kpi"><small>Faturamento · este mês</small><b>R$ 559,93</b><em>Ver vendas →</em>
      <div class="g"><div><small>Vendidas</small><i>7</i></div><div><small>Placas livres</small><i>8</i></div></div>
    </div>
    <div class="cli"><small>Últimas ativações</small>
      <div><span>B</span><p>Barbearia Modelo<em>Google</em></p><u>Ativa</u></div>
      <div><span>C</span><p>Café Exemplo<em>Instagram</em></p><u>Ativa</u></div>
    </div>
  </div>
</div></div>`;
posts.push({
  id: '16-revenda-2027', date: '2027-01-26T10:00:00',
  slides: [slide({
    theme: 'paper', tag: 'Programa de revenda',
    css: `
    .mkphone{position:absolute;right:56px;top:340px;width:380px;height:800px;border-radius:56px;background:#0B1220;padding:14px;box-shadow:0 50px 80px -30px rgba(11,18,32,.5);z-index:2;transform:rotate(3deg)}
    .mkscr{width:100%;height:100%;border-radius:44px;background:#EEF1F6;overflow:hidden}
    .ab{display:flex;align-items:center;justify-content:space-between;padding:26px 24px 18px;border-bottom:1.5px solid #DCE1EA;background:#fff}
    .ab img{height:26px}.ab span{width:30px}
    .in{padding:24px 22px}
    .hi{font-size:34px;font-weight:800;letter-spacing:-.03em}
    .sub{font-size:16px;color:var(--soft);margin-top:6px;line-height:1.4;font-weight:500}
    .btns{display:flex;gap:10px;margin-top:18px}
    .btns span{font-size:16px;font-weight:800;padding:12px 16px;border-radius:999px;display:inline-flex;gap:6px;align-items:center}
    .b1{background:#fff;border:1.5px solid #DCE1EA}.b2{background:var(--cobalt);color:#fff}
    .tabs{display:flex;gap:8px;margin-top:16px}
    .tabs span{font-size:14px;font-weight:700;padding:9px 13px;border-radius:999px;background:#fff;border:1.5px solid #DCE1EA}
    .tabs .on{background:#0B1220;color:#fff;border-color:#0B1220}
    .kpi{margin-top:18px;background:#0B1220;color:#fff;border-radius:22px;padding:22px 20px}
    .kpi small{display:block;font-size:14px;color:rgba(255,255,255,.6);font-weight:600}
    .kpi b{display:block;font-size:40px;font-weight:800;letter-spacing:-.03em;margin-top:6px}
    .kpi em{font-style:normal;font-size:14px;font-weight:700;color:rgba(255,255,255,.8)}
    .kpi .g{display:grid;grid-template-columns:1fr 1fr;margin-top:18px;border:1.5px solid rgba(255,255,255,.1);border-radius:14px}
    .kpi .g div{padding:14px}.kpi .g div+div{border-left:1.5px solid rgba(255,255,255,.1)}
    .kpi i{font-style:normal;font-size:26px;font-weight:800;display:block;margin-top:4px}
    .cli{margin-top:16px;background:#fff;border-radius:18px;padding:14px 16px}
    .cli>small{font-size:13px;color:var(--soft);font-weight:700}
    .cli div{display:flex;align-items:center;gap:12px;padding:10px 0;border-top:1.5px solid #EDF0F5;margin-top:8px}
    .cli span{width:34px;height:34px;border-radius:10px;background:var(--cobalt-soft);color:var(--cobalt);display:grid;place-items:center;font-weight:800;font-size:15px}
    .cli p{flex:1;font-size:15px;font-weight:800}.cli em{display:block;font-style:normal;font-size:12px;color:var(--soft);font-weight:600}
    .cli u{text-decoration:none;font-size:12px;font-weight:800;color:#1FA855;background:#E3F6EA;padding:5px 9px;border-radius:999px}
    .tiers{position:relative;z-index:3;margin-top:46px;max-width:500px}
    .tiers small{font-family:"JetBrains Mono",monospace;font-size:17px;letter-spacing:.1em;text-transform:uppercase;color:var(--soft);font-weight:700}
    .tiers div{display:flex;gap:12px;margin-top:14px}
    .tiers b{flex:1;text-align:center;background:var(--ink);color:#fff;border-radius:18px;padding:18px 8px;font-size:26px;font-weight:800}
    .tiers b i{display:block;font-style:normal;font-size:15px;font-weight:600;color:rgba(255,255,255,.6);margin-top:2px}
    .demo{position:absolute;right:64px;top:1170px;width:420px;text-align:center;font-family:"JetBrains Mono",monospace;font-size:15px;letter-spacing:.1em;text-transform:uppercase;color:var(--cobalt);z-index:3}
    .chk{margin-top:52px;display:flex;flex-direction:column;gap:26px;max-width:500px;position:relative;z-index:3}
    .chk div{display:flex;gap:18px;align-items:flex-start;font-size:27px;font-weight:700;line-height:1.3;letter-spacing:-.01em}
    .chk i{flex:none;width:42px;height:42px;border-radius:12px;background:var(--cobalt);display:grid;place-items:center;margin-top:-2px}
    .chk small{display:block;font-size:21px;color:var(--soft);font-weight:500;margin-top:4px;letter-spacing:0}
    `,
    body: `
    <p class="eb">Renda extra em 2027</p>
    <h1 class="m">A revenda é pra você <em>se…</em></h1>
    <div class="chk">
      <div><i><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7"/></svg></i><span>Já visita comércio<small>Agência, social media, gráfica, representante.</small></span></div>
      <div><i><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7"/></svg></i><span>Gosta de vender olho no olho<small>E de mostrar o produto funcionando.</small></span></div>
      <div><i><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7"/></svg></i><span>Quer começar pequeno<small>Lote a partir de 6 unidades, misturando modelos.</small></span></div>
      <div><i><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7"/></svg></i><span>Quer controlar tudo no celular<small>Painel próprio, sem mensalidade.</small></span></div>
    </div>
    <div class="tiers"><small>3 faixas de preço</small><div><b>6–14<i>unidades</i></b><b>15–29<i>unidades</i></b><b>30+<i>unidades</i></b></div></div>
    ${panel}
    <div class="demo">Demonstração · dados fictícios</div>
    <div class="foot"><span class="mono">Tabela de revenda no WhatsApp</span></div>`
  })],
  caption: `Pensando em uma renda extra em 2027? Veja se a revenda mstag combina com você 🤝

✅ Você já visita comércios: agência, social media, gráfica, representante comercial, quem vende porta a porta
✅ Gosta de vender olho no olho e mostrar o produto funcionando
✅ Quer começar com um lote pequeno, a partir de 6 unidades, misturando modelos e cores
✅ Quer acompanhar tudo pelo celular: o lote chega ligado à sua conta e o painel não tem mensalidade

Na hora da venda, você ativa a placa pelo painel, escolhe o destino do cliente (Google, Instagram, WhatsApp ou outro link) e testa ali mesmo.

💬 Os valores das 3 faixas (6 a 14, 15 a 29 e 30 ou mais) você recebe no WhatsApp: (41) 98469-9726
O preço de venda é você quem define. O resultado depende do seu preço, da sua região e do seu trabalho de venda.

ℹ️ Tela do painel em demonstração, com dados fictícios.

#revenda #rendaextra #empreendedorismo #revendanfc #plaquinhanfc #mstag`
});

/* 17 · 28/01 · Isso ou aquilo ------------------------------------------------ */
posts.push({
  id: '17-isso-ou-aquilo', date: '2027-01-28T10:00:00',
  slides: [slide({
    theme: 'black', tag: 'Isso ou aquilo',
    css: `
    .pairs{margin-top:54px;display:flex;flex-direction:column;gap:18px}
    .pr{display:grid;grid-template-columns:1fr 90px 1fr;align-items:center}
    .pr span{background:#1A1C22;border:1.5px solid rgba(255,255,255,.1);border-radius:24px;padding:30px 20px;text-align:center;font-size:34px;font-weight:800;letter-spacing:-.02em}
    .pr span.a{background:var(--cobalt);border-color:var(--cobalt)}
    .pr b{text-align:center;font-family:"JetBrains Mono",monospace;font-size:20px;color:rgba(255,255,255,.5);letter-spacing:.1em}
    `,
    body: `
    <p class="eb">Versão dono de negócio</p>
    <h1 class="m">Responde rápido, <em>sem pensar muito.</em></h1>
    <div class="pairs">
      <div class="pr"><span class="a">Pix</span><b>OU</b><span>Cartão</span></div>
      <div class="pr"><span>Balcão</span><b>OU</b><span class="a">Mesa</span></div>
      <div class="pr"><span class="a">Abrir cedo</span><b>OU</b><span>Fechar tarde</span></div>
      <div class="pr"><span>Avaliação</span><b>OU</b><span class="a">Seguidor</span></div>
      <div class="pr"><span class="a">Placa preta</span><b>OU</b><span>Placa azul</span></div>
    </div>
    <div class="foot"><span class="mono">Comenta as suas 5 👇</span><span class="mono">mstag</span></div>`
  })],
  caption: `Isso ou aquilo, versão dono de negócio 😄 Responde rápido, sem pensar muito:

💠 Pix ou 💳 cartão?
🧾 Balcão ou 🍽️ mesa?
🌅 Abrir cedo ou 🌙 fechar tarde?
⭐ Avaliação ou 📸 seguidor?
🖤 Placa preta ou 💙 placa azul?

Comenta as suas 5 👇 (a gente respondeu na arte, mas vale discordar)

#issoouaquilo #empreendedorismo #donodenegocio #comerciolocal #pequenosnegocios #mstag`
});

/* 18 · 30/01 · Carnaval ------------------------------------------------------ */
function confetti() {
  const cols = ['#FFC53D', '#FF6A3D', '#FFFFFF', '#8E9BFF', '#1FA855'];
  let s = '';
  let seed = 7;
  const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
  for (let i = 0; i < 70; i++) {
    const x = rnd() * 1080, y = rnd() * 1350, r = rnd() * 360, c = cols[i % cols.length];
    if (y > 260 && y < 780 && x < 900) continue;
    s += rnd() > .5
      ? `<rect x="${x.toFixed(0)}" y="${y.toFixed(0)}" width="22" height="10" rx="3" fill="${c}" transform="rotate(${r.toFixed(0)} ${x.toFixed(0)} ${y.toFixed(0)})"/>`
      : `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(5 + rnd() * 5).toFixed(1)}" fill="${c}"/>`;
  }
  return `<svg style="position:absolute;inset:0;z-index:1" viewBox="0 0 1080 1350">${s}</svg>`;
}
posts.push({
  id: '18-carnaval', date: '2027-01-30T10:00:00',
  slides: [slide({
    theme: 'cobalt', tag: 'Carnaval 2027',
    css: `
    .count{position:relative;z-index:3;margin-top:40px;display:inline-flex;align-items:baseline;gap:18px;background:#fff;color:var(--ink);border-radius:26px;padding:20px 30px;align-self:flex-start}
    .count b{font-size:76px;font-weight:800;letter-spacing:-.04em;color:var(--signal);line-height:1}
    .count span{font-size:28px;font-weight:700}
    .cl{position:relative;z-index:3;margin-top:44px;background:#fff;color:var(--ink);border-radius:30px;padding:16px 36px}
    .cl div{display:flex;gap:20px;align-items:center;padding:24px 0;border-bottom:1.5px solid #EDF0F5;font-size:29px;font-weight:700}
    .cl div:last-child{border:0}
    .cl i{flex:none;width:46px;height:46px;border-radius:12px;border:3px solid var(--cobalt);display:grid;place-items:center}
    .cl small{display:block;font-size:21px;color:var(--soft);font-weight:500;margin-top:2px}
    `,
    body: `
    ${confetti()}
    <p class="eb">Checklist de pré-folia</p>
    <h1 class="m">O bloco tá chegando. <em>E o seu balcão?</em></h1>
    <div class="count"><b>7</b><span>dias para o Carnaval</span></div>
    <div class="cl">
      <div><i></i><span>Horário especial no Google<small>Vai fechar ou mudar o horário? Avise antes.</small></span></div>
      <div><i></i><span>Plaquinha de avaliação à vista<small>Casa cheia = mais gente para avaliar.</small></span></div>
      <div><i></i><span>Cardápio e Wi-Fi num toque<small>Para a equipe não parar a cada pergunta.</small></span></div>
    </div>
    <div class="foot"><span class="mono">Produção em até 3 dias úteis + frete</span><span class="mono">mstag.com.br</span></div>`
  })],
  caption: `Faltam 7 dias para o Carnaval 🎉 O seu balcão já está pronto para a folia?

Checklist rápido:
☑️ Horário especial no Google: vai fechar ou mudar o horário? Avise o Google antes do cliente (a gente ensinou no post de fim de ano)
☑️ Plaquinha de avaliação à vista: casa cheia é mais gente feliz para avaliar
☑️ Cardápio e Wi-Fi num toque: o display multi-link responde as perguntas e a equipe não para

⏱️ Produção em até 3 dias úteis, mais o frete calculado pelo CEP. Se quiser a plaquinha no balcão antes da folia, peça com antecedência e confirme o prazo no WhatsApp (41) 98469-9726.

👉 Link na bio.

#carnaval2027 #carnaval #comerciolocal #restaurante #bar #avaliacaogoogle #mstag`
});

/* 19 · 02/02 · Clínicas e consultórios -------------------------------------- */
posts.push({
  id: '19-clinica-whatsapp', date: '2027-02-02T10:00:00',
  slides: [slide({
    theme: 'white', tag: 'Clínicas e consultórios',
    css: `
    .s.white{background:linear-gradient(180deg,#FFFFFF 0%,#EEF1F6 100%)}
    .wpl{position:absolute;left:72px;bottom:150px;width:410px;transform:rotate(-5deg);z-index:2}
    .chat{position:absolute;right:72px;bottom:190px;width:470px;background:#ECE5DD;border-radius:34px;padding:28px 24px 30px;z-index:3;box-shadow:0 40px 70px -30px rgba(11,18,32,.45)}
    .chat .hd{display:flex;gap:14px;align-items:center;background:#fff;border-radius:20px;padding:14px 18px;margin-bottom:22px}
    .chat .av{width:50px;height:50px;border-radius:50%;background:#1FA855;display:grid;place-items:center;color:#fff;font-weight:800;font-size:22px}
    .chat b{font-size:22px}.chat small{display:block;font-size:16px;color:var(--soft);font-weight:500}
    .msg{background:#DCF8C6;border-radius:18px 18px 4px 18px;padding:18px 20px;font-size:23px;font-weight:600;line-height:1.4;margin-left:40px}
    .send{margin-top:18px;display:flex;justify-content:flex-end}
    .send span{background:#1FA855;color:#fff;font-weight:800;font-size:20px;padding:14px 22px;border-radius:999px}
    .ill{position:absolute;right:72px;bottom:150px;width:470px;text-align:center;font-size:16px;color:var(--soft);z-index:3;font-weight:500}
    `,
    body: `
    <p class="eb">Recepção · retorno · agendamento</p>
    <h1 class="m">Consulta acabou? <em>O retorno começa no WhatsApp.</em></h1>
    <p class="lead">O paciente aproxima o celular na recepção e a conversa abre com a mensagem pronta. Ele só aperta enviar.</p>
    <div class="wpl">${plate('whatsapp', 'Sua Clínica')}</div>
    <div class="chat">
      <div class="hd"><div class="av">S</div><div><b>Sua Clínica</b><small>WhatsApp</small></div></div>
      <div class="msg">Olá! Quero agendar o meu retorno 🙂</div>
      <div class="send"><span>Enviar ➤</span></div>
    </div>
    <div class="ill">Exemplo de mensagem. Você escolhe o texto.</div>
    <div class="foot"><span class="mono">Plaquinha WhatsApp · R$ 79,99</span><span class="mono">mstag.com.br</span></div>`
  })],
  caption: `Consulta acabou, paciente na recepção, e o retorno fica para "depois eu ligo"? 📅

Com a Plaquinha NFC WhatsApp na recepção, o paciente aproxima o celular (ou aponta a câmera) e a conversa com a clínica abre com a mensagem já escrita, do jeito que você escolher. Por exemplo: "Olá! Quero agendar o meu retorno". Ele só aperta enviar.

✅ Sem salvar contato
✅ Sem digitar número
✅ A conversa já começa com o assunto certo

Serve para clínicas, consultórios, estética, odontologia, fisioterapia e psicologia. E combina com a plaquinha de avaliação no Google ao lado.

💬 Plaquinha WhatsApp · Linha Tech: R$ 79,99
📦 Kit Negócio (Google + Instagram + WhatsApp): R$ 189,00
Frete calculado pelo CEP. 👉 Link na bio.

#clinica #consultorio #odontologia #estetica #fisioterapia #whatsappbusiness #mstag`
});

module.exports = posts;
