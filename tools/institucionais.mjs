/*
 * Páginas institucionais (empresa e atendimento), geradas por tools/seo.mjs.
 * Só dados confirmados: empresa, CNPJ e cidade vêm de LOJA.empresa (js/config.js),
 * prazos e pagamento de COMERCIAL. Não acrescente políticas que não foram aprovadas.
 * Marcadores: {EMPRESA} {RAZAO} {CNPJ} {CIDADE} {SITE_EMPRESA} {WHATS} {EMAIL} {INSTAGRAM} {PRAZO} {PAGAMENTO}
 */
export const INSTITUCIONAIS = [
  {
    slug: "sobre",
    menu: "Sobre a mstag",
    titulo: "Sobre a mstag: plaquinhas NFC da Hinnovation | mstag",
    descricao: "A mstag é a marca de plaquinhas e cartões NFC com QR code da Hinnovation, empresa de tecnologia de Curitiba-PR. Conheça a empresa, o painel e os canais de atendimento.",
    resumo: "Quem está por trás da mstag e como falar com a gente.",
    kicker: "Empresa",
    h1: "A mstag é a marca de <em>plaquinhas NFC</em> da {EMPRESA}",
    lead: "A mstag vende plaquinhas e cartões NFC com QR code para negócios que querem facilitar a vida do cliente: avaliar no Google, seguir no Instagram, chamar no WhatsApp ou abrir o cardápio com um toque do celular.",
    secoes: [
      {
        eyebrow: "Quem somos",
        titulo: "Uma marca da {EMPRESA}",
        html: `<p>A mstag é um produto da <b>{EMPRESA}</b>, empresa de tecnologia de {CIDADE} que desenvolve sites, sistemas e plataformas. É da {EMPRESA} também o painel em que as plaquinhas de revenda são ativadas e configuradas.</p>
<ul class="lp-grid-list">
<li><b>Razão social</b><span>{RAZAO}</span></li>
<li><b>CNPJ</b><span>{CNPJ}</span></li>
<li><b>Cidade</b><span>{CIDADE}</span></li>
<li><b>Site da empresa</b><span><a href="{SITE_EMPRESA}" target="_blank" rel="noopener">{SITE_EMPRESA_CURTO}</a></span></li>
</ul>`,
      },
      {
        eyebrow: "O que fazemos",
        titulo: "Plaquinhas que chegam prontas para usar",
        html: `<p>Cada plaquinha sai com o link do cliente gravado e testado. Quem compra não precisa entender de tecnologia: escolhe o modelo, manda o link pelo WhatsApp e recebe a placa pronta.</p>
<p>Para quem quer revender, a mstag oferece lotes com painel próprio, sem mensalidade, para configurar cada placa na hora da venda. <a href="../revenda-plaquinha-nfc/">Conheça a revenda</a>.</p>`,
      },
      {
        eyebrow: "Fale com a gente",
        titulo: "Canais oficiais",
        html: `<ul class="lp-grid-list">
<li><b>WhatsApp</b><span><a data-whats="Olá! Vim pela página Sobre da mstag." data-medir="sobre" href="#" target="_blank" rel="noopener">{WHATS}</a>: pedidos, dúvidas e suporte</span></li>
<li><b>E-mail</b><span><a href="mailto:{EMAIL}">{EMAIL}</a></span></li>
<li><b>Instagram</b><span><a href="https://instagram.com/{INSTAGRAM}" target="_blank" rel="noopener">@{INSTAGRAM}</a></span></li>
</ul>
<p>Atendemos pela internet e enviamos para todo o Brasil. Veja como funcionam <a href="../atendimento/">pedido, entrega, pagamento e trocas</a>.</p>`,
      },
    ],
    relacionados: ["atendimento", "produtos", "revenda-plaquinha-nfc"],
  },
  {
    slug: "atendimento",
    menu: "Atendimento",
    titulo: "Atendimento, entrega, pagamento e trocas | mstag",
    descricao: "Como comprar na mstag: pedido pelo WhatsApp, produção em {PRAZO}, frete calculado pelo CEP, pagamento por {PAGAMENTO}, trocas, garantia e privacidade.",
    resumo: "Pedido, prazos, frete, pagamento, trocas e privacidade.",
    kicker: "Atendimento",
    h1: "Atendimento, entrega <em>e trocas</em>",
    lead: "Tudo o que acontece depois que você escolhe a sua plaquinha: como o pedido é fechado, quanto tempo leva, como é o frete e o que fazer se algo não sair como esperado.",
    secoes: [
      {
        eyebrow: "Pedido",
        titulo: "Como o pedido é fechado",
        html: `<ol class="lp-ol">
<li>Monte o carrinho no site, com nome e CEP, e toque em <b>Finalizar pedido no WhatsApp</b>. A mensagem já vai pronta.</li>
<li>No WhatsApp, confirmamos o seu link, o frete para o seu CEP e as formas de pagamento.</li>
<li>Com o pagamento e o link confirmados, a plaquinha entra em produção.</li>
</ol>
<p>Comprando {CONSULTA_QTD} unidades ou mais, o carrinho chama para a consulta de preço por quantidade. Para revender, veja o <a href="../revenda-plaquinha-nfc/">programa de revenda</a>.</p>`,
      },
      {
        eyebrow: "Entrega",
        titulo: "Prazos e frete",
        html: `<ul class="lp-grid-list">
<li><b>Produção</b><span>{PRAZO}, depois do pedido confirmado. A placa personalizada tem o prazo informado junto com a arte.</span></li>
<li><b>Frete</b><span>Calculado pelo seu CEP e informado no WhatsApp, antes do pagamento. O valor não está incluso nos preços do site.</span></li>
<li><b>Entrega</b><span>Enviamos para todo o Brasil. O prazo de transporte depende do CEP e é informado junto com o frete.</span></li>
</ul>`,
      },
      {
        eyebrow: "Pagamento",
        titulo: "Formas de pagamento",
        html: `<p>O pagamento é combinado no WhatsApp, por <b>{PAGAMENTO}</b>. Quando um valor vale só no Pix, isso aparece ao lado do preço.</p>`,
      },
      {
        eyebrow: "Trocas e garantia",
        titulo: "Se algo não sair como esperado",
        html: `<ul class="lp-grid-list">
<li><b>Link errado</b><span>Gravamos o link errado ou o seu link mudou? Fale com a gente no WhatsApp que a gente regrava.</span></li>
<li><b>Defeito</b><span>Se a plaquinha chegar com defeito ou parar de funcionar, chame no WhatsApp com uma foto da placa.</span></li>
<li><b>Seus direitos</b><span>As compras seguem o Código de Defesa do Consumidor, incluindo o direito de arrependimento nas compras feitas a distância e a garantia legal contra defeitos.</span></li>
</ul>`,
      },
      {
        eyebrow: "Privacidade",
        titulo: "O que o site guarda",
        html: `<p>O carrinho, o nome e o CEP que você digita ficam guardados só no seu navegador, para a próxima visita. O site não envia esses dados para nenhum servidor: eles só saem do seu aparelho na mensagem do WhatsApp que você mesmo envia.</p>
<p>Se a medição de visitas estiver ligada, ela registra só ações como ver um produto ou adicionar ao carrinho, sem nome, telefone, CEP ou link.</p>
<p>Nas plaquinhas de revenda, o painel conta as leituras sem guardar o IP de quem aproxima o celular.</p>`,
      },
    ],
    relacionados: ["sobre", "produtos", "plaquinha-nfc"],
  },
];
