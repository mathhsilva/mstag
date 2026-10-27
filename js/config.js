/*
 * Configuração da loja — edite aqui sem mexer no resto do site.
 * Preços, número do WhatsApp e textos principais ficam todos neste arquivo.
 */
/*
 * Endereço base do site, descoberto a partir deste próprio arquivo.
 * Faz as imagens funcionarem tanto na página principal quanto nas páginas em subpastas.
 */
(function () {
  var base = "";
  if (typeof document !== "undefined" && document.currentScript && document.currentScript.src) {
    base = new URL("..", document.currentScript.src).href;
  }
  window.ASSET = function (caminho) { return /^(https?:|data:|\/)/.test(caminho) ? caminho : base + caminho; };
})();

window.LOJA = {
  nome: "mstag",
  // Endereço oficial do site (usado no SEO: canonical, sitemap, dados estruturados)
  site: "https://mstag.com.br",
  // Número com DDI + DDD, só dígitos. Ex.: 5511987654321
  whatsapp: "5541984699726",
  whatsappExibicao: "(41) 98469-9726",
  instagram: "mstagbr",
  email: "contato@mstag.com.br",
  // Empresa responsável pela marca. Razão social, CNPJ e cidade conforme hinnovation.com.br.
  empresa: { nome: "Hinnovation", razaoSocial: "Hinnovation LTDA", cnpj: "58.404.029/0001-19", cidade: "Curitiba-PR", site: "https://hinnovation.com.br" },
  // Analytics: cole aqui o ID do Google Analytics 4 (ex.: "G-XXXXXXX") para ligar a medição.
  // Vazio = nada é carregado. Os eventos também vão para window.dataLayer (Google Tag Manager).
  ga4: "",
};

/*
 * Regras comerciais: um lugar só para prazos, pagamento, pedidos em quantidade e revenda.
 * Usado pelo site (main.js), pelas páginas geradas, pelos dados estruturados e pelo llms.txt.
 * Depois de mudar, rode   node tools/seo.mjs
 */
window.COMERCIAL = {
  envio: "Enviamos para todo o Brasil",
  frete: "O frete é calculado pelo seu CEP e informado no WhatsApp, antes do pagamento",
  prazoProducao: "3 a 4 dias úteis",
  pagamento: "Pix ou cartão",
  parcelas: 3, // aparece como "ou 3× de R$ x" ao lado do preço; 0 ou 1 esconde
  // A partir desta quantidade no carrinho (cada kit conta como 3), o site esconde os preços
  // e chama para a consulta de preço por quantidade (empresas que compram para uso próprio).
  consultaQuantidade: 5,
  revenda: {
    minimo: 6, // pedido mínimo do programa de revenda (painel incluso)
    // Faixas pela quantidade total do pedido. Hoje os valores são passados só no WhatsApp.
    // Para publicar a tabela e a simulação no site, acrescente  valor: 00.00  em cada faixa
    // (atenção: este arquivo é público, então o valor fica visível assim que entra aqui).
    faixas: [{ de: 6, ate: 14 }, { de: 15, ate: 29 }, { de: 30 }],
    misturarModelos: true, // a faixa vale para a soma do pedido, com modelos e cores à vontade
    modelos: [
      "Avaliação Google · Linha Clássica 10 × 10 cm (preto e azul ou azul)",
      "Avaliação Google · Linha Tech 10 × 10 cm",
      "Plaquinha NFC Instagram 10 × 10 cm",
      "Plaquinha NFC WhatsApp 10 × 10 cm",
    ],
    mensalidade: 0,
    painel: "https://app.mstag.com.br",
    validadeConvite: "7 dias",
  },
};
window.LOJA.prazo = "Produção em " + window.COMERCIAL.prazoProducao;

/*
 * Frete por região: NÃO vai para o site nem para os dados estruturados enquanto os valores
 * não forem confirmados e exibidos na página. Fica aqui só como referência.
 */
window.ENVIO_PENDENTE = {
  regioes: [
    { nome: "Sul", ufs: ["PR", "SC", "RS"], freteMax: 25, entrega: [2, 4] },
    { nome: "Sudeste", ufs: ["SP", "RJ", "MG", "ES"], freteMax: 30, entrega: [3, 5] },
    { nome: "Centro-Oeste", ufs: ["DF", "GO", "MT", "MS"], freteMax: 40, entrega: [3, 6] },
    { nome: "Nordeste", ufs: ["BA", "SE", "AL", "PE", "PB", "RN", "CE", "PI", "MA"], freteMax: 45, entrega: [4, 8] },
    { nome: "Norte", ufs: ["TO", "PA", "AP", "AM", "RR", "AC", "RO"], freteMax: 45, entrega: [5, 9] },
  ],
};

/*
 * Placa personalizada: arte do cliente (logo, cores e texto), com NFC e QR code.
 * Mesmos valores publicados em catalogo.mstag.com.br.
 */
window.PERSONALIZADA = {
  id: "personalizada",
  pagina: "produtos/placa-nfc-personalizada/",
  nome: "Placa NFC Personalizada",
  resumo: "A plaquinha com o seu logo, as suas cores e o texto que você quiser, com NFC e QR code. Para Google, Instagram, WhatsApp, cardápio, Wi-Fi, Pix ou o seu site.",
  tamanhos: [
    { id: "10x10", rotulo: "10 × 10 cm", uso: "Balcão e caixa", preco: 89.99 },
    { id: "10x15", rotulo: "10 × 15 cm", uso: "Em pé, com base em L", preco: 99.99 },
    { id: "20x30", rotulo: "20 × 30 cm", uso: "Em pé, com base em L", preco: 139.99, soPix: true },
  ],
  foto: { src: "assets/trabalhos/otica-zonatto-10x15.jpg", alt: "Arte de uma placa personalizada 10 × 15 cm entregue para a Ótica Família Zonatto, com QR code e NFC", w: 1000, h: 1500 },
};

/*
 * Linha Clássica: o design próprio da mstag, vendido com fotos reais das placas.
 * Para adicionar uma cor nova, coloque a imagem em assets/placas/ e registre em "imagens".
 */
window.CLASSICA = {
  id: "classica-google",
  pagina: "produtos/placa-avaliacao-google/", // página do produto (gerada por tools/seo.mjs)
  nome: "Avaliação Google · Linha Clássica",
  resumo: "O nosso design mais pedido. Aproximou o celular ou apontou a câmera, o cliente cai direto na tela de avaliação do seu perfil no Google.",
  selo: "Mais vendida",
  // exclusivoSite: true  -> mostra o selo "Preço exclusivo do site" perto do preço (desligado)
  material: "acrílico 3 mm · NFC + QR dinâmico",
  tamanhos: [
    { id: "10x10", rotulo: "10 × 10 cm", uso: "Balcão e caixa", preco: 79.99 },
    { id: "10x15", rotulo: "10 × 15 cm em L", uso: "Em pé no balcão e mesa", preco: 89.99 },
  ],
  cores: [
    { id: "preto-azul", rotulo: "Preto e azul", amostra: ["#121212", "#3057FF"] },
    { id: "azul", rotulo: "Azul", amostra: ["#1E3FD0", "#C9D1F4"] },
    { id: "preto-cinza", rotulo: "Preto e cinza", amostra: ["#121212", "#C2C2C2"] },
  ],
  imagens: {
    "10x10": {
      "preto-azul": "assets/placas/google-10x10-preto-azul.webp",
      "azul": "assets/placas/google-10x10-azul.webp",
    },
    "10x15": {
      "preto-azul": "assets/placas/google-10x15-preto-azul.webp",
      "azul": "assets/placas/google-10x15-azul.webp",
      "preto-cinza": "assets/placas/google-10x15-preto-cinza.webp",
    },
  },
};

/*
 * Cartão NFC Avaliação Google: um cartão só, com uma face preta e outra branca.
 * A primeira foto da lista é a capa do card.
 */
window.CARTAO_GOOGLE = {
  id: "cartao-google",
  pagina: "cartao-nfc-avaliacao-google/",
  nome: "Cartão NFC Avaliação Google",
  resumo: "Um cartão com duas faces, preta de um lado e branca do outro, que já vem com base de madeira para ficar em pé no balcão. Vire para combinar com o seu espaço. Um toque do celular e a tela de avaliação do seu perfil já abre.",
  preco: 19.9,
  selo: "Novo · base inclusa",
  material: "Cartão NFC dupla face + base de madeira",
  inclui: "Cartão dupla face + base de madeira",
  destaques: [
    "Base de madeira inclusa, sem custo extra",
    "Duas cores no mesmo cartão: preta e branca",
    "Use em pé na base, deitado no balcão ou na mão do atendente",
    "Chega com o link do seu perfil gravado",
  ],
  fotos: [
    { src: "assets/cartao/cartao-google-preto-suporte.webp", alt: "Face preta do cartão em pé na base de madeira que acompanha o produto" },
    { src: "assets/cartao/cartao-google-balcao.webp", alt: "Cartão NFC Avaliação Google, face preta, na mão de um atendente no balcão" },
    { src: "assets/cartao/cartao-google-branco-suporte.webp", alt: "Face branca do cartão em pé na base de madeira que acompanha o produto" },
    { src: "assets/cartao/cartao-google-preto.webp", alt: "Face preta do cartão deitada sobre uma bancada de pedra" },
    { src: "assets/cartao/cartao-google-branco.webp", alt: "Face branca do cartão deitada sobre uma bancada de pedra" },
  ],
};

/* Linha Tech: plaquinhas desenhadas pelo próprio site */
window.PRODUTOS = [
  {
    id: "google",
    nome: "Avaliação Google · Linha Tech",
    resumo: "Visual minimalista com o nome do seu negócio em destaque. Um toque e a tela de avaliação do seu perfil já abre.",
    preco: 79.99,
    medida: "10 × 10 cm · acrílico 3 mm",
    visual: { modelo: "google", cor: "dark" },
  },
  {
    id: "instagram",
    nome: "Plaquinha NFC Instagram",
    resumo: "Um toque abre seu perfil pronto para seguir. Ideal para balcão e provador.",
    preco: 79.99,
    medida: "10 × 10 cm · acrílico 3 mm",
    visual: { modelo: "instagram", cor: "light" },
  },
  {
    id: "whatsapp",
    nome: "Plaquinha NFC WhatsApp",
    resumo: "Abre a conversa com uma mensagem já escrita. Seu cliente só aperta enviar.",
    preco: 79.99,
    medida: "10 × 10 cm · acrílico 3 mm",
    visual: { modelo: "whatsapp", cor: "dark" },
  },
  {
    id: "multilink",
    pagina: "produtos/display-nfc-multilink/",
    nome: "Display de Mesa NFC Multi-link",
    resumo: "Uma página com cardápio, Wi-Fi, Pix, Instagram e WhatsApp. Troque os links quando quiser.",
    preco: 89.99,
    selo: "Para restaurantes",
    medida: "10 × 15 cm · em pé, com base",
    visual: { modelo: "multilink", cor: "clear" },
  },
  {
    id: "cartao",
    nome: "Cartão de Visita NFC",
    resumo: "Seu contato inteiro no celular do cliente com um toque. Nunca mais acaba o estoque.",
    preco: 39.9,
    indisponivel: true, // aparece no site, mas não pode ser comprado (tire esta linha para voltar a vender)
    medida: "8,5 × 5,4 cm · PVC",
    visual: { modelo: "cartao", cor: "dark" },
  },
  {
    id: "kit",
    nome: "Kit Negócio · 3 plaquinhas NFC",
    resumo: "Google + Instagram + WhatsApp com o mesmo visual. O combo que mais gira no balcão.",
    preco: 189,
    precoDe: 239.97, // soma das três avulsas: 3 × 79,99
    selo: "Economize R$ 50,97",
    medida: "3 × 10 × 10 cm · acrílico 3 mm",
    visual: { modelo: "kit", cor: "dark" },
  },
];
