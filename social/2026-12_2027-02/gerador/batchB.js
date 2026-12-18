const { slide, plate, classica, GOOGLE, STAR, WAVES } = require('./lib.js');
const posts = [];

const PIN = (c = '#3047FF', s = 44) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24"><path d="M12 22s7-6.3 7-12a7 7 0 1 0-14 0c0 5.7 7 12 7 12z" fill="${c}"/><circle cx="12" cy="10" r="2.6" fill="#fff"/></svg>`;
const starsRow = (n, size = 26) => {
  let s = '';
  for (let i = 0; i < 5; i++) s += STAR(i < n ? '#FFC53D' : '#D3DAE6', size);
  return `<span class="stars">${s}</span>`;
};

/* 07 · 05/01 · Temporada: turista confia nas estrelas ------------------------ */
posts.push({
  id: '07-turista', date: '2027-01-05T10:00:00',
  slides: [slide({
    theme: 'cobalt', tag: 'Temporada de verão',
    css: `
    .search{margin-top:60px;padding:30px 34px 14px;position:relative;z-index:3;color:var(--ink)}
    .q{display:flex;align-items:center;gap:16px;background:var(--paper);border-radius:999px;padding:18px 26px;font-size:28px;font-weight:600;color:var(--soft)}
    .res{display:grid;grid-template-columns:64px 1fr auto;gap:22px;align-items:center;padding:28px 6px;border-bottom:1.5px solid #EDF0F5}
    .res:last-child{border:0}
    .res h3{font-size:31px;font-weight:800;letter-spacing:-.02em}
    .res .m{display:flex;align-items:center;gap:12px;margin-top:6px;font-size:24px;font-weight:700}
    .res .m small{font-weight:500;color:var(--soft);font-size:22px}
    .res .tagx{font-family:"JetBrains Mono",monospace;font-size:16px;letter-spacing:.08em;text-transform:uppercase;padding:9px 14px;border-radius:10px;background:var(--cobalt-soft);color:var(--cobalt);font-weight:700}
    .res.win{background:linear-gradient(90deg,rgba(48,71,255,.06),rgba(48,71,255,0));border-radius:18px}
    .ill{font-size:17px;color:var(--soft);text-align:right;padding:6px 0 8px;font-weight:500}
    `,
    body: `
    <p class="eb">Férias · cidade cheia de gente de fora</p>
    <h1 class="m">Turista não conhece ninguém. <em>Ele confia nas estrelas.</em></h1>
    <div class="card search">
      <div class="q"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#4A5670" stroke-width="2.5" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>restaurante perto de mim</div>
      <div class="res win">${PIN('#3047FF', 56)}<div><h3>Restaurante A</h3><div class="m">4,8 ${starsRow(5)} <small>(326 avaliações)</small></div></div><span class="tagx">Escolhido</span></div>
      <div class="res">${PIN('#9AA5BF', 56)}<div><h3>Restaurante B</h3><div class="m">4,9 ${starsRow(5)} <small>(9 avaliações)</small></div></div><span></span></div>
      <div class="res">${PIN('#9AA5BF', 56)}<div><h3>Restaurante C</h3><div class="m">4,2 ${starsRow(4)} <small>(41 avaliações)</small></div></div><span></span></div>
      <div class="ill">Ilustração com nomes e números fictícios</div>
    </div>
    <div class="foot"><span class="mono">Nota boa + muita avaliação</span><span class="mono">mstag.com.br</span></div>`
  })],
  caption: `Janeiro é mês de gente de fora na cidade ☀️🧳

E quem está de férias não tem indicação de ninguém. Abre o Google, digita "perto de mim" e escolhe pelas estrelas e pela quantidade de avaliações.

Por isso não basta ter nota alta. Um lugar com 4,9 e 9 avaliações passa menos confiança do que um com 4,8 e centenas delas.

O jeito de chegar lá é pedir para todo cliente, todo dia. A plaquinha de avaliação fica no caixa e abre a tela de estrelas com um toque, enquanto o cliente ainda está ali. A nota é sempre decisão dele.

💳 Cartão NFC com base: R$ 19,90
⭐ Placa Linha Clássica: a partir de R$ 79,99
🚚 Frete calculado pelo CEP

👉 Link na bio.

#ferias #verao2027 #turismo #avaliacaogoogle #googlemaps #comerciolocal #mstag`
});

/* 08 · 07/01 · Aproximar não é pagar (segurança) ---------------------------- */
posts.push({
  id: '08-aproximar-nao-e-pagar', date: '2027-01-07T10:00:00',
  slides: [
    slide({
      theme: 'dark', tag: '01 / 03',
      css: `
      .vs{margin-top:auto;margin-bottom:40px;display:grid;grid-template-columns:1fr 1fr;gap:22px}
      .vs .card{padding:36px 34px;min-height:330px;display:flex;flex-direction:column}
      .vs .k{font-family:"JetBrains Mono",monospace;font-size:17px;letter-spacing:.1em;text-transform:uppercase;font-weight:700}
      .vs h3{font-size:38px;font-weight:800;letter-spacing:-.02em;margin-top:auto;line-height:1.1}
      .vs p{font-size:23px;margin-top:10px;line-height:1.4;font-weight:500}
      .vs .a{background:#fff;color:var(--ink)}.vs .a .k{color:var(--cobalt)}.vs .a p{color:var(--soft)}
      .vs .b{background:#161E30;color:#fff;border:1.5px solid rgba(255,255,255,.1)}.vs .b .k{color:#FF8A66}.vs .b p{color:rgba(255,255,255,.65)}
      .ic{width:74px;height:74px;border-radius:20px;display:grid;place-items:center;margin-bottom:26px}
      .a .ic{background:var(--cobalt-soft)}.b .ic{background:rgba(255,106,61,.14)}`,
      body: `
      <p class="eb">Dúvida que todo cliente tem</p>
      <h1>Aproximou a plaquinha. <em>Pagou alguma coisa?</em> Não.</h1>
      <div class="vs">
        <div class="card a"><div class="ic">${WAVES('#3047FF', 40)}</div><span class="k">Plaquinha NFC</span><h3>Só abre um link.</h3><p>Avaliação, Instagram, WhatsApp, cardápio.</p></div>
        <div class="card b"><div class="ic"><svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#FF8A66" stroke-width="2.2" stroke-linecap="round"><rect x="3" y="6" width="18" height="12" rx="2.5"/><path d="M3 10h18M7 15h4"/></svg></div><span class="k">Maquininha</span><h3>Essa sim cobra.</h3><p>E sempre mostra o valor antes.</p></div>
      </div>
      <div class="foot"><span class="swipe">3 perguntas de segurança →</span></div>`
    }),
    slide({
      theme: 'paper', tag: '02 / 03',
      css: `
      .qa{margin-top:52px;display:flex;flex-direction:column;gap:22px}
      .qa .card{padding:38px 40px}
      .qa h3{font-size:36px;font-weight:800;letter-spacing:-.02em;display:flex;gap:18px;align-items:baseline}
      .qa h3 span{font-family:"JetBrains Mono",monospace;font-size:20px;color:var(--cobalt);font-weight:700}
      .qa p{font-size:26px;color:var(--soft);margin-top:12px;line-height:1.45;font-weight:500}
      .qa p b{color:var(--ink)}`,
      body: `
      <p class="eb">Perguntas e respostas</p>
      <h1 class="sm">Sem susto no balcão</h1>
      <div class="qa">
        <div class="card"><h3><span>01</span>A plaquinha cobra alguma coisa?</h3><p><b>Não.</b> O chip guarda só um endereço de internet. Ele não tem ligação com conta, cartão ou Pix.</p></div>
        <div class="card"><h3><span>02</span>Ela consegue ver os meus dados?</h3><p><b>Não.</b> Quem lê é o celular. A plaquinha não acessa fotos, contatos nem senhas.</p></div>
        <div class="card"><h3><span>03</span>Abre alguma coisa escondida?</h3><p><b>Não.</b> O link abre no navegador, à vista, e você vê em que página caiu antes de fazer qualquer coisa.</p></div>
      </div>`
    }),
    slide({
      theme: 'cobalt', tag: '03 / 03',
      css: `
      .pl{position:absolute;right:-30px;bottom:115px;width:500px;transform:rotate(-8deg);z-index:2}
      .tips{margin-top:60px;display:flex;flex-direction:column;gap:18px;max-width:500px;position:relative;z-index:3}
      .tips .chip{justify-content:flex-start;white-space:normal;font-size:26px;padding:22px 28px;border-radius:22px;line-height:1.3}`,
      body: `
      <p class="eb">Dica pro balcão</p>
      <h1 class="m">Cliente confia no que <em>reconhece.</em></h1>
      <div class="tips">
        <span class="chip">🏷️ Plaquinha com o nome do seu negócio</span>
        <span class="chip">👀 Em lugar visível, perto do caixa</span>
        <span class="chip">🗣️ Equipe explicando: "é só aproximar"</span>
      </div>
      <div class="pl">${plate('google', 'Café Exemplo')}</div>
      <div class="foot"><span class="mono">Linha Tech · R$ 79,99</span><span class="mono">mstag.com.br</span></div>`
    }),
  ],
  caption: `"Se eu encostar o celular, vai cobrar alguma coisa?" 🤔

Essa pergunta aparece em todo balcão, e a resposta é não. Aproximar o celular da plaquinha não é a mesma coisa que pagar por aproximação.

📲 A plaquinha NFC guarda só um link. Ela abre a avaliação, o Instagram, o WhatsApp ou o cardápio.
💳 Quem cobra é a maquininha, e ela sempre mostra o valor antes.

E mais:
🔒 A plaquinha não acessa fotos, contatos nem senhas. Quem lê é o celular.
🌐 O link abre no navegador, à vista.

Dica: plaquinha com o nome do seu negócio, em lugar visível, passa ainda mais confiança. A Linha Tech já vem com o nome em destaque, por R$ 79,99.

📌 Salve para mostrar ao cliente desconfiado.

#nfc #seguranca #plaquinhanfc #pagamentoporaproximacao #duvidas #comerciolocal #mstag`
});

/* 09 · 09/01 · Anatomia da plaquinha ----------------------------------------- */
posts.push({
  id: '09-anatomia', date: '2027-01-09T10:00:00',
  slides: [slide({
    theme: 'paper', tag: 'Linha Clássica · 10 × 15 cm',
    css: `
    .stage{position:absolute;left:50%;top:430px;width:360px;margin-left:-180px;z-index:2}
    .lbl{position:absolute;z-index:3;width:250px}
    .lbl b{display:block;font-size:27px;font-weight:800;letter-spacing:-.02em;line-height:1.15}
    .lbl span{display:block;font-size:20px;color:var(--soft);margin-top:4px;line-height:1.35;font-weight:500}
    .lbl i{font-style:normal;font-family:"JetBrains Mono",monospace;font-size:16px;color:var(--cobalt);font-weight:700;letter-spacing:.08em}
    .L{left:72px;text-align:right}.R{left:758px}
    .lines{position:absolute;inset:0;z-index:2;pointer-events:none}
    `,
    body: `
    <p class="eb">Por dentro da plaquinha</p>
    <h1 class="sm">O que tem em cada <em>detalhe.</em></h1>
    <div class="stage">${classica('10x15', 'preto-azul')}</div>
    <svg class="lines" viewBox="0 0 1080 1350">
      <g stroke="#3047FF" stroke-width="2.5" fill="#3047FF">
        <line x1="330" y1="520" x2="372" y2="520"/><circle cx="372" cy="520" r="7"/>
        <line x1="330" y1="790" x2="440" y2="805"/><circle cx="440" cy="805" r="7"/>
        <line x1="330" y1="930" x2="430" y2="908"/><circle cx="430" cy="908" r="7"/>
        <line x1="750" y1="610" x2="570" y2="620"/><circle cx="570" cy="620" r="7"/>
        <line x1="750" y1="820" x2="690" y2="815"/><circle cx="690" cy="815" r="7"/>
        <line x1="750" y1="970" x2="705" y2="950"/><circle cx="705" cy="950" r="7"/>
      </g>
    </svg>
    <div class="lbl L" style="top:485px"><i>01</i><b>Acrílico 3 mm</b><span>Firme, fácil de limpar.</span></div>
    <div class="lbl L" style="top:755px"><i>02</i><b>Chip NFC</b><span>Sem bateria. O celular dá a energia.</span></div>
    <div class="lbl L" style="top:900px"><i>03</i><b>Aproxime o celular</b><span>Ícone que ensina o cliente.</span></div>
    <div class="lbl R" style="top:575px"><i>04</i><b>Logo oficial do Google</b><span>O cliente sabe na hora o que vai abrir.</span></div>
    <div class="lbl R" style="top:790px"><i>05</i><b>QR code dinâmico</b><span>Para quem não tem NFC. O destino pode ser trocado.</span></div>
    <div class="lbl R" style="top:940px"><i>06</i><b>Em L, em pé</b><span>Aparece de longe no balcão.</span></div>
    <div class="foot"><span class="mono">A partir de R$ 79,99 · 3 cores</span><span class="mono">mstag.com.br</span></div>`
  })],
  caption: `Já parou para ver o que tem em cada detalhe da plaquinha? 🔍

1️⃣ Acrílico 3 mm: firme e fácil de limpar
2️⃣ Chip NFC: não tem bateria, quem dá a energia é o celular na hora da leitura
3️⃣ Ícone "aproxime o celular": ensina o cliente sem ninguém precisar explicar
4️⃣ Logo do Google: o cliente sabe na hora o que vai abrir
5️⃣ QR code dinâmico: para quem não tem NFC, e o destino pode ser trocado sem fazer outra placa
6️⃣ Formato em L: fica em pé e aparece de longe

É a Placa Avaliação Google da Linha Clássica: 10 × 10 cm por R$ 79,99 ou 10 × 15 cm em L por R$ 89,99, em preto e azul, azul ou preto e cinza. Frete calculado pelo CEP.

👉 Link na bio.

#plaquinhanfc #avaliacaogoogle #qrcodedinamico #nfc #design #comerciolocal #mstag`
});

/* 10 · 12/01 · Modelo de resposta a avaliação negativa ---------------------- */
posts.push({
  id: '10-resposta-1-estrela', date: '2027-01-12T10:00:00',
  slides: [
    slide({
      theme: 'dark', tag: '01 / 03',
      css: `
      .bigstars{margin-top:auto;margin-bottom:50px;display:flex;gap:14px}
      .bigstars svg{width:150px;height:150px}`,
      body: `
      <p class="eb">Avaliações no Google</p>
      <h1 class="xl">Recebeu<br><em>1 estrela.</em><br>E agora?</h1>
      <div class="bigstars">${STAR('#FFC53D', 150)}${STAR('#1F2A40', 150)}${STAR('#1F2A40', 150)}${STAR('#1F2A40', 150)}${STAR('#1F2A40', 150)}</div>
      <div class="foot"><span class="swipe">Um modelo para copiar →</span></div>`
    }),
    slide({
      theme: 'paper', tag: '02 / 03',
      css: `
      .rev{margin-top:44px;padding:32px 36px}
      .rev .who{display:flex;gap:18px;align-items:center}
      .rev .av{width:60px;height:60px;border-radius:50%;background:#FFE7DF;color:#D2491F;display:grid;place-items:center;font-weight:800;font-size:26px}
      .rev b{font-size:26px}.rev small{display:block;font-size:20px;color:var(--soft);font-weight:500}
      .rev p{font-size:30px;margin-top:16px;font-weight:500}
      .ans{margin-top:20px;padding:36px 38px;border-left:8px solid var(--cobalt)}
      .ans .k{font-family:"JetBrains Mono",monospace;font-size:17px;letter-spacing:.1em;text-transform:uppercase;color:var(--cobalt);font-weight:700}
      .ans p{font-size:32px;line-height:1.6;margin-top:14px;font-weight:500}
      .ans mark{background:var(--cobalt-soft);color:var(--cobalt);padding:2px 10px;border-radius:8px;font-weight:700}
      .ill{font-size:18px;color:var(--soft);margin-top:14px;font-weight:500}`,
      body: `
      <p class="eb">Modelo de resposta</p>
      <h1 class="sm">Copie, adapte e responda.</h1>
      <div class="card rev"><div class="who"><div class="av">M</div><div><b>Cliente</b><small>${'★'} há 2 dias</small></div></div><p>"Esperei 40 minutos e ninguém veio me atender."</p></div>
      <div class="card ans"><span class="k">Sua resposta</span>
        <p>Oi, <mark>nome</mark>. Obrigado por contar como foi. Sentimos muito pela <mark>espera no atendimento</mark>, não é o que queremos para ninguém. Já <mark>o que você mudou</mark>. Se quiser, chama a gente no <mark>WhatsApp</mark> para resolvermos.<br>— <mark>seu nome</mark>, <mark>cargo</mark></p>
      </div>
      <p class="ill">Avaliação fictícia, só para exemplo.</p>`
    }),
    slide({
      theme: 'cobalt', tag: '03 / 03',
      css: `
      .dont{margin-top:56px;display:flex;flex-direction:column;gap:18px}
      .dont .card{padding:30px 34px;color:var(--ink);display:flex;gap:24px;align-items:center}
      .dont .x{width:60px;height:60px;border-radius:16px;background:#FFE7DF;display:grid;place-items:center;flex:none}
      .dont h3{font-size:32px;font-weight:800;letter-spacing:-.02em}
      .dont p{font-size:22px;color:var(--soft);margin-top:4px;font-weight:500}
      .end{margin-top:40px;font-size:32px;line-height:1.4;font-weight:600;color:#fff;max-width:900px}
      .end em{font-style:normal;color:#BFC7FF}`,
      body: `
      <p class="eb">Evite</p>
      <h1 class="m">3 erros que pesam mais que a <em>estrela.</em></h1>
      <div class="dont">
        <div class="card"><span class="x"><svg width="28" height="28" viewBox="0 0 24 24" stroke="#D2491F" stroke-width="3.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></span><div><h3>Responder de cabeça quente</h3><p>Espere, releia e só depois publique.</p></div></div>
        <div class="card"><span class="x"><svg width="28" height="28" viewBox="0 0 24 24" stroke="#D2491F" stroke-width="3.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></span><div><h3>Expor dados do cliente</h3><p>Pedido, telefone e detalhes, só no privado.</p></div></div>
        <div class="card"><span class="x"><svg width="28" height="28" viewBox="0 0 24 24" stroke="#D2491F" stroke-width="3.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></span><div><h3>Colar a mesma resposta</h3><p>Quem lê percebe na hora.</p></div></div>
      </div>
      <p class="end">E quanto mais avaliações o seu perfil tem, <em>menos uma nota sozinha pesa na média.</em></p>
      <div class="foot"><span class="mono">Salve este post</span><span class="mono">mstag.com.br</span></div>`
    }),
  ],
  caption: `Recebeu 1 estrela no Google. E agora? ⭐

Respira. Uma resposta bem feita mostra para quem está lendo que tem gente de verdade cuidando do negócio. Um modelo para copiar e adaptar:

"Oi, [nome]. Obrigado por contar como foi. Sentimos muito pela [o que aconteceu], não é o que queremos para ninguém. Já [o que você mudou]. Se quiser, chama a gente no [WhatsApp] para resolvermos.
— [seu nome], [cargo]"

Evite:
❌ responder de cabeça quente
❌ expor dados do cliente em público
❌ colar a mesma resposta em todas

E lembra: quanto mais avaliações o perfil tem, menos uma nota sozinha pesa na média. Por isso vale pedir para todo cliente, todos os dias.

📌 Salve para a próxima vez.

#avaliacaogoogle #googlemeunegocio #atendimentoaocliente #reputacaoonline #dicasdenegocio #mstag`
});

/* 11 · 14/01 · Pet shop ------------------------------------------------------ */
const PAW = (c, s) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="${c}"><ellipse cx="6" cy="9" rx="2.1" ry="2.7"/><ellipse cx="10" cy="5.5" rx="2.1" ry="2.7"/><ellipse cx="14.5" cy="5.5" rx="2.1" ry="2.7"/><ellipse cx="18.5" cy="9" rx="2.1" ry="2.7"/><path d="M12.2 11c-3.3 0-6.2 3.6-6.2 6.1 0 1.9 1.6 2.6 3.1 2.6 1.3 0 2-.6 3.1-.6s1.8.6 3.1.6c1.5 0 3.1-.7 3.1-2.6 0-2.5-2.9-6.1-6.2-6.1z"/></svg>`;
posts.push({
  id: '11-pet-shop', date: '2027-01-14T10:00:00',
  slides: [slide({
    theme: 'paper', tag: 'Pet shop · banho e tosa',
    css: `
    .paws{position:absolute;inset:0;z-index:1}
    .paws span{position:absolute;opacity:.09}
    .p1{position:absolute;left:90px;bottom:180px;width:420px;transform:rotate(-7deg);z-index:2}
    .p2{position:absolute;right:90px;bottom:250px;width:420px;transform:rotate(6deg);z-index:2}
    .bubble{position:absolute;left:400px;bottom:690px;z-index:3;background:#fff;border-radius:24px 24px 24px 6px;padding:20px 26px;font-size:24px;font-weight:700;box-shadow:0 20px 40px -20px rgba(11,18,32,.35)}
    `,
    body: `
    <div class="paws">
      <span style="left:820px;top:120px;transform:rotate(20deg)">${PAW('#3047FF', 120)}</span>
      <span style="left:700px;top:300px;transform:rotate(-10deg)">${PAW('#3047FF', 90)}</span>
      <span style="left:900px;top:430px;transform:rotate(30deg)">${PAW('#3047FF', 80)}</span>
      <span style="left:40px;top:1150px;transform:rotate(-20deg)">${PAW('#3047FF', 90)}</span>
    </div>
    <p class="eb">Para pet shops e veterinárias</p>
    <h1 class="m">Banho e tosa aprovados.<br><em>5 estrelas no Google.</em></h1>
    <p class="lead">O tutor chega para buscar o pet feliz da vida. É nessa hora que a avaliação acontece.</p>
    <div class="bubble">🐾 "Olha como ficou lindo!"</div>
    <div class="p1">${plate('google', 'Seu Pet Shop')}</div>
    <div class="p2">${plate('instagram', 'Seu Pet Shop')}</div>
    <div class="foot"><span class="mono">Linha Tech · R$ 79,99 cada</span><span class="mono">mstag.com.br</span></div>`
  })],
  caption: `Banho e tosa aprovados 🐶✂️ Agora é só o Google ficar sabendo.

No pet shop, a melhor hora de pedir avaliação é na entrega: o tutor vê o pet cheiroso, tira foto e sai sorrindo. Se avaliar der trabalho, fica para depois. Com a plaquinha no balcão, ele aproxima o celular e a tela de estrelas já abre.

E como todo tutor adora postar foto do pet, a plaquinha de Instagram ao lado abre o seu perfil pronto para seguir (e marcar 😉).

⭐ Plaquinha Avaliação Google · Linha Tech: R$ 79,99
📸 Plaquinha Instagram: R$ 79,99
📦 Ou o Kit Negócio com Google + Instagram + WhatsApp por R$ 189,00

Frete calculado pelo CEP. 👉 Link na bio.

Marca aqui o pet shop do seu bichinho 🐾

#petshop #banhoetosa #veterinaria #petlovers #avaliacaogoogle #plaquinhanfc #mstag`
});

/* 12 · 16/01 · Academias em janeiro ----------------------------------------- */
posts.push({
  id: '12-academia', date: '2027-01-16T10:00:00',
  slides: [slide({
    theme: 'black', tag: 'Academias e estúdios',
    css: `
    .s.black{background:#0E0F12}
    .stripe{position:absolute;right:-140px;top:420px;width:700px;height:700px;border-radius:50%;background:radial-gradient(circle,rgba(48,71,255,.55),rgba(48,71,255,0) 70%);z-index:1}
    .plates{position:absolute;right:72px;bottom:120px;display:flex;flex-direction:column;gap:26px;width:330px;z-index:2}
    .plates .x{transform:rotate(-4deg)} .plates .y{transform:rotate(3deg);margin-left:-60px}
    .list{margin-top:60px;display:flex;flex-direction:column;gap:20px;max-width:520px;position:relative;z-index:3}
    .it{display:flex;gap:20px;align-items:flex-start}
    .it .n{flex:none;width:54px;height:54px;border-radius:14px;background:var(--cobalt);display:grid;place-items:center;font-weight:800;font-size:26px}
    .it h3{font-size:30px;font-weight:800;letter-spacing:-.02em;line-height:1.15}
    .it p{font-size:22px;color:rgba(255,255,255,.65);margin-top:4px;line-height:1.35;font-weight:500}
    .jan{font-family:"JetBrains Mono",monospace;font-weight:700;color:var(--signal)}
    `,
    body: `
    <div class="stripe"></div>
    <p class="eb">Janeiro · <span class="jan">matrícula nova</span></p>
    <h1 class="m">Aluno novo motivado? <em>Aproveita agora.</em></h1>
    <div class="list">
      <div class="it"><span class="n">1</span><div><h3>Na recepção</h3><p>Avaliação no Google depois da primeira semana.</p></div></div>
      <div class="it"><span class="n">2</span><div><h3>No espelho</h3><p>Instagram para seguir e marcar o treino.</p></div></div>
      <div class="it"><span class="n">3</span><div><h3>No balcão</h3><p>WhatsApp para tirar dúvida e indicar amigo.</p></div></div>
    </div>
    <div class="plates"><div class="x">${plate('instagram', 'Sua Academia')}</div><div class="y">${plate('whatsapp', 'Sua Academia')}</div></div>
    <div class="foot"><span class="mono">Kit Negócio · R$ 189,00</span><span class="mono">mstag.com.br</span></div>`
  })],
  caption: `Janeiro é o mês da academia cheia de aluno novo 💪

E aluno novo é o mais animado: posta treino, comenta com os amigos e topa avaliar. Três lugares para aproveitar essa energia:

1️⃣ Recepção: plaquinha de avaliação no Google, para pedir depois da primeira semana
2️⃣ Espelho ou área de alongamento: plaquinha de Instagram, para seguir e marcar a academia no story
3️⃣ Balcão: plaquinha de WhatsApp, para tirar dúvida de plano e indicar amigo

Serve para academia, estúdio de pilates, crossfit, dança e luta.

📦 Kit Negócio com as três (Google + Instagram + WhatsApp): de R$ 239,97 por R$ 189,00
Ou cada uma por R$ 79,99. Frete calculado pelo CEP.

👉 Link na bio.

#academia #pilates #crossfit #personaltrainer #instagramparanegocios #avaliacaogoogle #mstag`
});

/* 13 · 19/01 · Cartão x Placa ----------------------------------------------- */
posts.push({
  id: '13-cartao-ou-placa', date: '2027-01-19T10:00:00',
  slides: [slide({
    theme: 'paper', tag: 'Comparativo',
    css: `
    .cmp{margin-top:44px;padding:0;overflow:hidden}
    .hd{display:grid;grid-template-columns:240px 1fr 1fr}
    .hd > div{padding:26px 24px;text-align:center}
    .hd .ph{height:230px;display:grid;place-items:center}
    .hd .ph img{height:220px;width:220px;object-fit:cover;border-radius:22px}
    .hd .ph .pc{width:200px}
    .hd h3{font-size:30px;font-weight:800;letter-spacing:-.02em;margin-top:12px}
    .hd .pr{font-size:40px;font-weight:800;color:var(--cobalt);letter-spacing:-.03em}
    .rw{display:grid;grid-template-columns:240px 1fr 1fr;border-top:1.5px solid #EDF0F5}
    .rw > div{padding:24px 24px;font-size:24px;line-height:1.35;font-weight:600}
    .rw .k{font-family:"JetBrains Mono",monospace;font-size:16px;letter-spacing:.08em;text-transform:uppercase;color:var(--soft);font-weight:700;display:flex;align-items:center}
    .rw > div:nth-child(2){background:#FAFBFD}
    `,
    body: `
    <p class="eb">Avaliação no Google</p>
    <h1 class="sm">Cartão ou placa? <em>Depende do seu balcão.</em></h1>
    <div class="card cmp">
      <div class="hd"><div></div>
        <div style="background:#FAFBFD"><div class="ph"><img src="assets/cartao/cartao-google-branco-suporte.webp"></div><h3>Cartão NFC</h3><div class="pr">R$ 19,90</div></div>
        <div><div class="ph">${classica('10x10', 'azul')}</div><h3>Placa Clássica</h3><div class="pr">R$ 79,99</div></div>
      </div>
      <div class="rw"><div class="k">Formato</div><div>Cartão dupla face + base de madeira</div><div>Acrílico 3 mm, 10 × 10 ou 10 × 15 em L</div></div>
      <div class="rw"><div class="k">Leitura</div><div>Aproximando o celular (NFC)</div><div>NFC + QR code para a câmera</div></div>
      <div class="rw"><div class="k">Trocar link</div><div>A mstag regrava o chip</div><div>QR dinâmico, sem fazer outra placa</div></div>
      <div class="rw"><div class="k">Melhor para</div><div>Mão do atendente e balcão pequeno</div><div>Caixa e balcão, visível de longe</div></div>
    </div>
    <div class="foot"><span class="mono">Frete pelo CEP</span><span class="mono">mstag.com.br</span></div>`
  })],
  caption: `Cartão NFC ou Placa Clássica? As duas abrem a tela de avaliação do seu Google. A diferença está no seu balcão 👇

💳 Cartão NFC · R$ 19,90
Dupla face (preta e branca) com base de madeira. Lê aproximando o celular. Ótimo na mão do atendente ou em balcão pequeno. Se o link mudar, a mstag regrava.

⭐ Placa Clássica · a partir de R$ 79,99
Acrílico 3 mm, 10 × 10 cm ou 10 × 15 cm em L, em 3 cores. Tem NFC e QR code, para quem prefere a câmera. O QR é dinâmico: o destino troca sem fazer outra placa.

Ainda em dúvida? Manda uma foto do seu balcão no WhatsApp (41) 98469-9726 que a gente ajuda a escolher.

👉 Link na bio. Frete calculado pelo CEP.

#avaliacaogoogle #cartaonfc #plaquinhanfc #qualescolher #comerciolocal #mstag`
});

module.exports = posts;
