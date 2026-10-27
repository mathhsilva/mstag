/*
 * Páginas de produto. Cada uma é gerada em /<slug>/index.html por tools/seo.mjs.
 * Preços, tamanhos, cores e fotos vêm do js/config.js (campo "produto" aponta para ele):
 *   "classica"       → CLASSICA
 *   "cartao-google"  → CARTAO_GOOGLE
 *   "personalizada"  → PERSONALIZADA
 *   "multilink"      → PRODUTOS (id "multilink")
 *
 * Escreva aqui só o que está confirmado. Medida, material ou garantia que ainda não foram
 * confirmados ficam de fora (não use texto provisório).
 * Marcadores aceitos: {PRECO_MIN} {PRAZO} {PAGAMENTO} {WHATS}
 */
export const PRODUTO_PAGINAS = [
  {
    slug: "produtos/placa-avaliacao-google",
    produto: "classica",
    menu: "Placa de avaliação Google · Linha Clássica",
    curto: "Placa de avaliação Google",
    titulo: "Placa de Avaliação Google 10 × 10 com NFC e QR Code | mstag",
    descricao: "Placa de avaliação Google em acrílico 3 mm, 10 × 10 cm ou 10 × 15 cm em L, com NFC e QR code dinâmico. Chega gravada e testada. A partir de {PRECO_MIN}.",
    resumo: "A placa padrão de acrílico, 10 × 10 cm ou 10 × 15 cm em L, com NFC e QR code.",
    kicker: "Linha Clássica · acrílico 3 mm · NFC + QR code",
    h1: "Placa de avaliação Google <em>10 × 10 cm</em>",
    lead: "O nosso design padrão, com a faixa em onda. O cliente aproxima o celular ou aponta a câmera e abre a tela de avaliação do seu perfil no Google. Também em 10 × 15 cm em L, para ficar em pé.",
    ficha: [
      ["Medidas", "10 × 10 cm (balcão e caixa) ou 10 × 15 cm em L (em pé no balcão e na mesa)"],
      ["Material", "Acrílico 3 mm"],
      ["Leitura", "NFC (aproximação) e QR code dinâmico (câmera)"],
      ["Cores", "10 × 10 cm: preto e azul ou azul. 10 × 15 cm em L: preto e azul, azul ou preto e cinza"],
      ["Destino", "Tela de avaliação do seu Perfil da Empresa no Google"],
    ],
    inclui: ["A placa no tamanho e na cor escolhidos", "O link de avaliação do seu perfil gravado e testado", "QR code impresso", "Fita dupla-face para fixar"],
    dados: [
      "O link do seu Perfil da Empresa no Google (no painel do perfil, em “Pedir avaliações”).",
      "Não sabe onde encontrar? Mande o nome e o endereço do negócio que a gente acha.",
      "O tamanho e a cor, se ainda não escolheu no carrinho.",
    ],
    funcionamento: `<p>O QR code da Linha Clássica é <b>dinâmico</b>: ele leva a um endereço da mstag que encaminha o cliente para o seu perfil. Por isso, o destino pode ser trocado sem imprimir outra placa, por exemplo se você mudar de endereço ou abrir outra unidade.</p>
<p>Como passa por esse endereço, o QR code depende do serviço da mstag no ar para encaminhar. O chip NFC é gravado e testado por nós antes do envio.</p>`,
    limitacoes: [
      "O cliente precisa de internet no celular e de uma conta Google para publicar a avaliação.",
      "A placa abre a tela de avaliação; a nota e o comentário são escolha do cliente. Não existe avaliação automática nem nota garantida.",
      "Avaliações ajudam o perfil, mas nenhuma placa garante posição no Google.",
    ],
    faq: [
      ["Qual a diferença entre a placa padrão e a personalizada?", "A placa padrão (Linha Clássica) tem o design da mstag e sai a partir de {PRECO_MIN}. A personalizada leva o seu logo, as suas cores e o seu texto, e é feita sob medida para o seu negócio."],
      ["Posso trocar o destino depois?", "Pode. O QR code da Linha Clássica é dinâmico, então o destino é trocado sem imprimir outra placa. Fale com a gente no WhatsApp."],
      ["Dá para colocar Google e Instagram na mesma placa?", "Esta placa abre um destino: a avaliação no Google. Para reunir Google, Instagram, WhatsApp e outros links numa placa só, veja o display multi-link."],
      ["Qual tamanho escolher?", "A 10 × 10 cm é para deixar deitada ou fixada no balcão e no caixa. A 10 × 15 cm em L fica em pé sozinha, bem à vista no balcão ou na mesa."],
      ["A placa funciona sem internet?", "A placa não precisa de bateria nem de energia. Quem precisa de internet é o celular do cliente, para abrir a tela de avaliação."],
    ],
    relacionados: ["plaquinha-avaliacao-google", "cartao-nfc-avaliacao-google", "produtos/placa-nfc-personalizada"],
  },

  {
    slug: "produtos/placa-nfc-personalizada",
    produto: "personalizada",
    menu: "Placa NFC personalizada",
    curto: "Placa NFC personalizada",
    titulo: "Placa NFC Personalizada com Logo, NFC e QR Code | mstag",
    descricao: "Placa NFC personalizada com o seu logo, cores e texto, com NFC e QR code para Google, Instagram, WhatsApp, cardápio ou Pix. 10 × 10, 10 × 15 ou 20 × 30 cm. A partir de {PRECO_MIN}.",
    resumo: "Com o seu logo, as suas cores e o seu texto, em 10 × 10, 10 × 15 ou 20 × 30 cm.",
    kicker: "Personalizada · NFC + QR code",
    h1: "Placa NFC personalizada <em>com a cara do seu negócio</em>",
    lead: "A plaquinha com o seu logo, as suas cores e o texto que você quiser, com NFC e QR code. Para avaliação no Google, Instagram, WhatsApp, cardápio, Wi-Fi, Pix ou o seu site. Chega gravada e testada, igual às prontas.",
    ficha: [
      ["Medidas", "10 × 10 cm (balcão e caixa), 10 × 15 cm ou 20 × 30 cm (em pé, com base em L)"],
      ["Arte", "Com o seu logo, as suas cores e o seu texto"],
      ["Leitura", "NFC (aproximação) e QR code (câmera)"],
      ["Destino", "Google, Instagram, WhatsApp, cardápio, Wi-Fi, Pix ou o seu site"],
      ["Pagamento", "10 × 10 e 10 × 15 cm: {PAGAMENTO}. 20 × 30 cm: valor no Pix"],
    ],
    inclui: ["A placa com a sua arte no tamanho escolhido", "Base em L nos tamanhos 10 × 15 e 20 × 30 cm", "O seu link gravado e testado", "QR code impresso"],
    dados: [
      "O seu logo (de preferência em boa resolução) e as cores da marca.",
      "O texto que você quer na placa.",
      "O destino: link do perfil no Google, @ do Instagram, número do WhatsApp, cardápio ou site.",
    ],
    funcionamento: `<p>Antes da produção, confirmamos com você no WhatsApp a arte e para onde a placa vai levar o cliente. Se você já sabe que vai querer trocar o destino depois, avise nessa conversa.</p>
<p>Outro tamanho ou formato? A gente faz o orçamento no WhatsApp.</p>`,
    limitacoes: [
      "O prazo de produção da personalizada é informado no WhatsApp, junto com a arte.",
      "O cliente precisa de internet no celular para abrir o destino.",
      "A placa leva o cliente até o destino; avaliações, seguidores e mensagens dependem dele.",
    ],
    faq: [
      ["Qual a diferença entre a padrão e a personalizada?", "A padrão (Linha Clássica) tem o design da mstag. A personalizada é feita com o seu logo, as suas cores e o seu texto."],
      ["Preciso ter a arte pronta?", "Não. Mande o seu logo, as cores e o texto que você quer, e a gente combina a arte com você no WhatsApp."],
      ["Posso colocar Google e Instagram na mesma placa?", "Fale com a gente no WhatsApp para combinar. Se a ideia é reunir vários links numa placa, veja também o display multi-link."],
      ["O valor de 20 × 30 cm vale no cartão?", "O valor de {PRECO_20X30} da placa 20 × 30 cm é no Pix. Para outras formas de pagamento, consulte no WhatsApp."],
    ],
    relacionados: ["produtos/placa-avaliacao-google", "produtos/display-nfc-multilink", "plaquinha-nfc"],
  },

  {
    slug: "produtos/display-nfc-multilink",
    produto: "multilink",
    menu: "Display de mesa NFC multi-link",
    curto: "Display NFC multi-link",
    titulo: "Display de Mesa NFC Multi-link: vários links numa placa | mstag",
    descricao: "Display de mesa 10 × 15 cm com NFC e QR code que abre uma página com cardápio, Wi-Fi, Pix, Instagram, WhatsApp e avaliação no Google. Por {PRECO_MIN}.",
    resumo: "Uma página com cardápio, Wi-Fi, Pix e redes, aberta por NFC ou QR code na mesa.",
    kicker: "Multi-link · 10 × 15 cm · em pé",
    h1: "Display NFC multi-link: <em>vários links</em> numa placa só",
    lead: "Para quem quer mais de um destino na mesma placa. O cliente aproxima o celular ou aponta a câmera e abre uma página com todos os seus links: cardápio, Wi-Fi, Pix, Instagram, WhatsApp e avaliação no Google.",
    ficha: [
      ["Medidas", "10 × 15 cm, em pé, com base"],
      ["Acabamento", "Preto fosco, branco ou cristal"],
      ["Leitura", "NFC (aproximação) e QR code (câmera)"],
      ["Destino", "Uma página com os seus links: cardápio, Wi-Fi, Pix, Instagram, WhatsApp, Google"],
    ],
    inclui: ["O display com base", "A página com os seus links montada por nós", "NFC gravado e testado", "QR code impresso"],
    dados: [
      "Os links que vão na página: cardápio (PDF, site ou plataforma de pedidos), Instagram, WhatsApp, avaliação no Google.",
      "Nome da rede e senha do Wi-Fi e a chave Pix, se quiser que apareçam.",
      "O nome do negócio.",
    ],
    funcionamento: `<p>Aqui a placa não abre um link só: o NFC e o QR code levam a <b>uma página com todos os seus links</b>. Os links ficam nessa página, então dá para trocar um preço, um cardápio ou uma rede sem trocar a placa.</p>
<p>Como a página fica hospedada pela mstag, o display depende desse serviço no ar. A senha do Wi-Fi e a chave Pix que você colocar na página ficam visíveis para quem abrir.</p>`,
    limitacoes: [
      "O display abre os links que você já tem. Ele não é um sistema de pedidos nem de pagamento.",
      "O cliente precisa de internet no celular para abrir a página.",
    ],
    faq: [
      ["Dá para colocar Google e Instagram na mesma placa?", "Sim, é para isso que serve o multi-link: avaliação no Google, Instagram e os outros links ficam na mesma página."],
      ["Consigo trocar os links depois?", "Sim. Os links ficam na página, e você troca quando quiser, sem trocar a placa."],
      ["Preciso ter um cardápio digital pronto?", "Não precisa ser nada complexo. Um PDF do cardápio já funciona. Se você usa uma plataforma de pedidos, o display pode abrir essa página."],
      ["Quantos displays preciso?", "O ideal é um por mesa, para ninguém precisar pedir emprestado. No caixa, uma placa de avaliação costuma bastar."],
    ],
    relacionados: ["cardapio-digital-nfc", "plaquinha-nfc-instagram", "produtos/placa-nfc-personalizada"],
  },
];

/*
 * O cartão NFC de avaliação Google continua em /cartao-nfc-avaliacao-google/ (endereço já indexado),
 * que agora também traz a ficha do produto. Os dados dele ficam aqui.
 */
export const FICHA_CARTAO = {
  ficha: [
    ["Formato", "Cartão NFC dupla face: uma face preta e uma branca"],
    ["Base", "Base de madeira inclusa, para o cartão ficar em pé"],
    ["Leitura", "Só NFC (aproximação). O cartão não tem QR code"],
    ["Texto impresso", "“Review Us On Google”, em inglês, com o logo do Google e estrelas"],
    ["Destino", "Tela de avaliação do seu Perfil da Empresa no Google"],
  ],
  inclui: ["O cartão dupla face", "A base de madeira", "O link de avaliação do seu perfil gravado no chip e testado"],
  dados: [
    "O link do seu Perfil da Empresa no Google.",
    "Não sabe onde encontrar? Mande o nome e o endereço do negócio que a gente acha.",
  ],
  funcionamento: `<p>O link de avaliação do seu perfil é gravado direto no chip do cartão. Para trocar o destino, a gente regrava o chip.</p>`,
  limitacoes: [
    "Como o cartão não tem QR code, ele funciona só em celulares com NFC (a maioria dos Android e o iPhone XS em diante).",
    "O texto do cartão é em inglês. Para um texto em português ou com a sua marca, veja a placa personalizada.",
    "O cliente precisa de internet e de uma conta Google para publicar a avaliação.",
  ],
};
