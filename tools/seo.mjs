#!/usr/bin/env node
/*
 * Gera tudo que é de SEO a partir de js/config.js, do FAQ do index.html e dos arquivos de conteúdo:
 *   tools/paginas.mjs            guias (páginas de busca) e revenda
 *   tools/produtos-paginas.mjs   páginas de produto
 *   tools/institucionais.mjs     empresa e atendimento
 * Rode sempre que mudar preços, produtos, perguntas ou páginas:   node tools/seo.mjs
 *
 * Atualiza:
 *   index.html           dados estruturados, linha de produtos, tabela "Quanto custa" e links do rodapé
 *   <slug>/index.html    guias, páginas de produto, /produtos/, /sobre/ e /atendimento/
 *   404.html             página "não encontrada" (usada pelo .htaccess)
 *   sitemap.xml  robots.txt  llms.txt
 *   tools/lastmod.json   data da última mudança real de cada página (usada no sitemap)
 */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";
import { PAGINAS } from "./paginas.mjs";
import { PRODUTO_PAGINAS, FICHA_CARTAO } from "./produtos-paginas.mjs";
import { INSTITUCIONAIS } from "./institucionais.mjs";

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ler = (f) => fs.readFileSync(path.join(raiz, f), "utf8");
const gravar = (f, txt) => {
  fs.mkdirSync(path.dirname(path.join(raiz, f)), { recursive: true });
  fs.writeFileSync(path.join(raiz, f), txt);
};

// Carrega a configuração da loja como o navegador carregaria
const ctx = { window: {} };
vm.runInNewContext(ler("js/config.js"), ctx);
const { LOJA, COMERCIAL, CLASSICA, CARTAO_GOOGLE: CARTAO, PRODUTOS, PERSONALIZADA: PERSO } = ctx.window;
const SITE = LOJA.site.replace(/\/$/, "");
const url = (p) => SITE + "/" + p.replace(/^\//, "");
// data no fuso do Brasil (a mesma que aparece no calendário de quem publica)
const hoje = new Date().toLocaleDateString("sv-SE", { timeZone: "America/Sao_Paulo" });
const brl = (v) => "R$ " + v.toFixed(2).replace(".", ","); // sem quebra entre R$ e o valor
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const semTags = (s) => String(s).replace(/<[^>]+>/g, "");
const telefone = "+55" + LOJA.whatsapp.replace(/^55/, "");
const whatsHref = (msg) => "https://api.whatsapp.com/send?phone=" + LOJA.whatsapp + "&text=" + encodeURIComponent(msg);
const REV = COMERCIAL.revenda;
const multilink = PRODUTOS.find((p) => p.id === "multilink");

/* ---------- Data da última mudança real (lastmod) ---------- */
// Cada página é gerada com DATA_MOD no lugar da data; se o resto do conteúdo não mudou,
// a data anterior é mantida. Assim o sitemap só avisa o Google quando algo mudou de verdade.
const REG = "tools/lastmod.json";
const registroAntigo = fs.existsSync(path.join(raiz, REG)) ? JSON.parse(ler(REG)) : {};
const registro = {};
const DATA_MOD = "__DATA_MODIFICACAO__";
function comData(endereco, html) {
  const hash = crypto.createHash("sha1").update(html.replace(/\r/g, "")).digest("hex").slice(0, 16); // ignora CRLF/LF
  const antigo = registroAntigo[endereco];
  const data = antigo && antigo.hash === hash ? antigo.data : hoje;
  registro[endereco] = { hash, data };
  return html.split(DATA_MOD).join(data);
}

/* ---------- Catálogo em formato único ---------- */
// "grupo" é a chave usada em PAGINAS[].mostrar e no data-mostrar do site
const catalogo = [];
if (CARTAO) {
  catalogo.push({
    id: CARTAO.id, grupo: CARTAO.id, nome: CARTAO.nome + " com base de madeira", detalhe: CARTAO.inclui || "",
    descricao: CARTAO.resumo, preco: CARTAO.preco, imagem: CARTAO.fotos[0].src, pagina: CARTAO.pagina,
  });
}
for (const t of CLASSICA.tamanhos) {
  const imgs = CLASSICA.imagens[t.id];
  catalogo.push({
    id: `${CLASSICA.id}-${t.id}`, grupo: "classica", nome: `Placa NFC Avaliação Google ${t.rotulo} · Linha Clássica`,
    detalhe: `Acrílico 3 mm com NFC e QR code · ${Object.keys(imgs).length} cores`,
    descricao: CLASSICA.resumo, preco: t.preco, precoDe: t.precoDe, imagem: imgs[Object.keys(imgs)[0]], pagina: CLASSICA.pagina,
  });
}
for (const t of PERSO.tamanhos) {
  catalogo.push({
    id: `${PERSO.id}-${t.id}`, grupo: "personalizada", nome: `${PERSO.nome} ${t.rotulo}`,
    detalhe: `Arte com o seu logo · NFC e QR code${t.soPix ? " · valor no Pix" : ""}`,
    descricao: PERSO.resumo, preco: t.preco, imagem: PERSO.foto.src, pagina: PERSO.pagina,
  });
}
for (const p of PRODUTOS) {
  if (p.indisponivel) continue; // fora de venda: não entra em preços nem dados estruturados
  catalogo.push({
    // no catálogo de busca, todo nome leva "NFC" (é assim que as pessoas pesquisam)
    id: p.id, grupo: p.id, nome: /NFC/.test(p.nome) ? p.nome : /^(Plaquinha|Display|Kit)/.test(p.nome) ? p.nome.replace(/^(\S+)/, "$1 NFC") : "Plaquinha NFC " + p.nome,
    detalhe: p.medida, descricao: p.resumo, preco: p.preco, precoDe: p.precoDe, pagina: p.pagina,
    // foto gerada por tools/produtos.mjs (o Google exige "image" em todo Product)
    imagem: fs.existsSync(path.join(raiz, `assets/produtos/${p.id}.webp`)) ? `assets/produtos/${p.id}.webp` : null,
  });
}
catalogo.sort((a, b) => a.preco - b.preco);
const menor = catalogo[0].preco;
const maior = catalogo[catalogo.length - 1].preco;
const doGrupo = (grupos) => catalogo.filter((c) => grupos.includes(c.grupo));
const precoClassica10 = CLASSICA.tamanhos.find((t) => t.id === "10x10").preco;

/* ---------- Marcadores de texto ---------- */
const faixaTxt = (f) => (f.ate ? `${f.de} a ${f.ate}` : `${f.de} ou mais`);
const revendaComValores = REV.faixas.every((f) => typeof f.valor === "number");
function revendaFaixasHtml() {
  const lista = `<ul class="lp-grid-list lp-faixas">\n${REV.faixas.map((f, i) => `<li><span class="lp-faixas__q">${faixaTxt(f)}</span><b>unidades por pedido</b><span>${
    revendaComValores ? `<strong class="lp-faixas__v">${brl(f.valor)} por unidade</strong>` : i === 0 ? "Primeira faixa, para começar a revender." : i === REV.faixas.length - 1 ? "O menor valor por unidade." : "Valor por unidade menor."
  }</span></li>`).join("\n")}\n</ul>`;
  const investimento = revendaComValores
    ? `<p>O pedido mínimo é de <b>${REV.minimo} unidades</b>, ou seja, um primeiro pedido a partir de <b>${brl(REV.minimo * REV.faixas[0].valor)}</b> em plaquinhas, mais o frete para o seu CEP.</p>`
    : `<p>O pedido mínimo é de <b>${REV.minimo} unidades</b>, somando todos os modelos. O valor de cada plaquinha depende da faixa de quantidade do pedido e é informado no WhatsApp, junto com o frete para o seu CEP.</p>`;
  return `${investimento}\n${lista}\n<p>${REV.mensalidade === 0 ? "O painel do revendedor vem junto, sem mensalidade. " : ""}O preço de venda para o seu cliente é você quem define. Como referência, no nosso site a plaquinha 10 × 10 cm sai por ${brl(precoClassica10)}.</p>`;
}
function revendaSimulacaoHtml() {
  const aviso = `<p class="lp-nota">Faturamento é o que entra com as vendas. Margem bruta é o faturamento menos o custo das plaquinhas. Frete, taxas de pagamento, impostos, deslocamento e outros custos reduzem esse resultado. Isto não é promessa de lucro nem de vendas: o resultado depende do preço que você pratica e de quantas plaquinhas você vende.</p>`;
  if (!revendaComValores) {
    return `<p>Antes de comprar um lote, faça a conta separando duas coisas:</p>
<ul class="lp-grid-list">
<li><b>Faturamento</b><span>Quantidade vendida × o seu preço de venda.</span></li>
<li><b>Margem bruta</b><span>Faturamento − o que você pagou pelas plaquinhas.</span></li>
<li><b>Resultado</b><span>Margem bruta − frete, taxas, impostos e os seus outros custos.</span></li>
</ul>
<p>Peça os valores de cada faixa no WhatsApp e simule com o preço que você pretende cobrar na sua região.</p>
${aviso}`;
  }
  const venda = precoClassica10;
  const linhas = REV.faixas.map((f) => {
    const q = f.de, fat = q * venda, custo = q * f.valor;
    return `<tr><th scope="row">${q} unidades</th><td>${brl(fat)}</td><td>${brl(custo)}</td><td>${brl(fat - custo)}</td></tr>`;
  }).join("\n");
  return `<p>Exemplo vendendo cada plaquinha por ${brl(venda)}, o preço da 10 × 10 cm no nosso site, e comprando a quantidade mínima de cada faixa:</p>
<div class="lp-table-wrap"><table class="lp-table">
<thead><tr><th scope="col">Lote vendido</th><th scope="col">Faturamento</th><th scope="col">Custo das plaquinhas</th><th scope="col">Margem bruta</th></tr></thead>
<tbody>
${linhas}
</tbody></table></div>
${aviso}`;
}
const TOKENS = {
  "{PRECO_SITE_10X10}": brl(precoClassica10),
  "{REV_MIN}": String(REV.minimo),
  "{PRAZO}": COMERCIAL.prazoProducao,
  "{PAGAMENTO}": COMERCIAL.pagamento,
  "{CONVITE}": REV.validadeConvite,
  "{CONSULTA_QTD}": String(COMERCIAL.consultaQuantidade),
  "{WHATS}": LOJA.whatsappExibicao,
  "{EMAIL}": LOJA.email,
  "{INSTAGRAM}": LOJA.instagram,
  "{EMPRESA}": LOJA.empresa.nome,
  "{RAZAO}": LOJA.empresa.razaoSocial,
  "{CNPJ}": LOJA.empresa.cnpj,
  "{CIDADE}": LOJA.empresa.cidade,
  "{SITE_EMPRESA}": LOJA.empresa.site,
  "{SITE_EMPRESA_CURTO}": LOJA.empresa.site.replace(/^https?:\/\//, ""),
  "{PRECO_20X30}": brl(PERSO.tamanhos.find((t) => t.id === "20x30").preco),
  "{REVENDA_FAIXAS}": revendaFaixasHtml(),
  "{REVENDA_SIMULACAO}": revendaSimulacaoHtml(),
  "{REVENDA_INVESTIMENTO}": revendaComValores
    ? `Na primeira faixa, o mínimo de ${REV.minimo} unidades sai por ${brl(REV.minimo * REV.faixas[0].valor)} em plaquinhas.`
    : "Os valores de cada faixa são informados no WhatsApp.",
  "{REVENDA_MODELOS}": `<ul class="ticks">\n${REV.modelos.map((m) => `<li>${esc(m)}</li>`).join("\n")}\n</ul>`,
  "{REVENDA_MODELOS_TXT}": REV.modelos.join("; "),
};
function sub(t, min) {
  let s = String(t);
  if (min !== undefined) s = s.replace(/\{PRECO_MIN\}/g, brl(min));
  for (const [k, v] of Object.entries(TOKENS)) s = s.split(k).join(v);
  return s;
}

/* ---------- Dados estruturados ---------- */
function produtoLD(c) {
  return {
    "@type": "Product",
    "@id": url(c.pagina ? c.pagina + "#produto-" + c.id : `#produto-${c.id}`),
    name: c.nome,
    description: c.descricao,
    ...(c.imagem ? { image: url(c.imagem) } : {}),
    brand: { "@type": "Brand", name: LOJA.nome },
    category: "Plaquinha NFC",
    offers: {
      "@type": "Offer", price: c.preco.toFixed(2), priceCurrency: "BRL",
      // produzida depois do pedido (prazo de produção informado no site)
      availability: "https://schema.org/MadeToOrder", url: url(c.pagina || "#produtos"),
      seller: { "@id": url("#empresa") },
    },
  };
}
const listaLD = (nome, itens) => ({ "@type": "ItemList", name: nome, itemListElement: itens.map((c, i) => ({ "@type": "ListItem", position: i + 1, item: produtoLD(c) })) });
const faqLD = (faq) => ({ "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: semTags(f.a) } })) });
const scriptLD = (grafo) => `  <script type="application/ld+json">\n${JSON.stringify({ "@context": "https://schema.org", "@graph": grafo }, null, 2).replace(/</g, "\\u003c")}\n  </script>\n`;
const migalhasLD = (endereco, itens) => ({
  "@type": "BreadcrumbList", "@id": endereco + "#migalhas",
  itemListElement: [{ name: "Início", item: url("") }, ...itens].map((x, i) => ({ "@type": "ListItem", position: i + 1, name: x.name, item: x.item })),
});

function tabelaPrecos(itens, recuo = "          ", pre = "") {
  return `${recuo}<table class="price-table">\n` +
    `${recuo}  <thead><tr><th scope="col">Produto</th><th scope="col">Preço</th></tr></thead>\n` +
    `${recuo}  <tbody>\n` +
    itens.map((c) => `${recuo}    <tr><th scope="row">${c.pagina ? `<a href="${pre}${c.pagina}">${esc(c.nome)}</a>` : esc(c.nome)}${c.detalhe ? `<small>${esc(c.detalhe)}</small>` : ""}</th><td>${c.precoDe ? `<s>${brl(c.precoDe)}</s>` : ""}${brl(c.preco)}</td></tr>\n`).join("") +
    `${recuo}  </tbody>\n${recuo}</table>\n`;
}

function trocarEntre(texto, inicio, fim, novo) {
  const i = texto.indexOf(inicio), j = texto.indexOf(fim);
  if (i < 0 || j < 0) throw new Error(`Marcador não encontrado: ${inicio}`);
  const iFim = texto.indexOf("-->", i) + 3;
  return texto.slice(0, iFim) + "\n" + novo + texto.slice(texto.lastIndexOf("\n", j) + 1);
}
function entre(texto, inicio, fim) {
  const i = texto.indexOf(inicio), j = texto.indexOf(fim);
  if (i < 0 || j < 0) throw new Error(`Marcador não encontrado: ${inicio}`);
  return texto.slice(texto.indexOf("\n", i) + 1, j);
}

/* ---------- Desenhos reaproveitados ---------- */
// QR ilustrativo (mesmo desenho do site) e placa Clássica com logo por cima dos marcadores
function qr(seed) {
  let s = 0, cells = "";
  for (let k = 0; k < seed.length; k++) s = (s * 31 + seed.charCodeAt(k)) >>> 0;
  const rnd = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  const finder = (x, y) => `<rect x="${x}" y="${y}" width="7" height="7" fill="#0B1220"/><rect x="${x + 1}" y="${y + 1}" width="5" height="5" fill="#fff"/><rect x="${x + 2}" y="${y + 2}" width="3" height="3" fill="#0B1220"/>`;
  for (let y = 0; y < 21; y++) for (let x = 0; x < 21; x++) {
    const f = (x < 8 && y < 8) || (x > 12 && y < 8) || (x < 8 && y > 12);
    if (!f && rnd() > 0.52) cells += `<rect x="${x}" y="${y}" width="1" height="1"/>`;
  }
  return `<svg viewBox="0 0 21 21" shape-rendering="crispEdges" aria-hidden="true"><g fill="#0B1220">${cells}</g>${finder(0, 0)}${finder(14, 0)}${finder(0, 14)}</svg>`;
}
const G = '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="23" fill="#fff"/><path d="M35.5 24.3c0-.9-.1-1.7-.2-2.5H24v4.8h6.5a5.6 5.6 0 0 1-2.4 3.6v3h3.9c2.2-2.1 3.5-5.1 3.5-8.9Z" fill="#4285F4"/><path d="M24 36c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.1 0-5.8-2.1-6.7-5h-4v3.1A12 12 0 0 0 24 36Z" fill="#34A853"/><path d="M17.3 26.3a7.2 7.2 0 0 1 0-4.6v-3.1h-4a12 12 0 0 0 0 10.8l4-3.1Z" fill="#FBBC05"/><path d="M24 16.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4A12 12 0 0 0 13.3 18.6l4 3.1c.9-2.9 3.6-4.9 6.7-4.9Z" fill="#EA4335"/></svg>';
// Mesmo desenho de placaClassica() do js/main.js
function placaClassica(pre, tamId, corId, prioridade) {
  const tam = CLASSICA.tamanhos.find((t) => t.id === (tamId || CLASSICA.tamanhos[0].id));
  const cor = CLASSICA.cores.find((c) => c.id === (corId || CLASSICA.cores[0].id));
  const src = CLASSICA.imagens[tam.id][cor.id];
  const alto = tam.id === "10x15";
  const carga = prioridade ? ' fetchpriority="high"' : ' loading="lazy"';
  return `<div class="pc ${alto ? "pc--tall" : "pc--square"}"><img src="${pre}${src}" alt="Placa NFC de avaliação Google, Linha Clássica, ${tam.rotulo}, ${cor.rotulo.toLowerCase()}" width="800" height="${alto ? 1200 : 800}" decoding="async"${carga}><span class="pc__logo">${G}</span><span class="pc__qr">${qr("classica" + tam.id)}</span></div>`;
}
function visual(v, pre) {
  if (v.tipo === "classica") {
    return `<div class="lp-visual lp-visual--classica" aria-hidden="false">
          <div class="lp-visual__glow" aria-hidden="true"></div>
          <div class="lp-visual__placa">${placaClassica(pre, null, null, true)}</div>
          <img class="lp-visual__foto" src="${pre}${v.foto}" alt="Cartão NFC de avaliação Google em pé na base de madeira" width="900" height="900" decoding="async">
        </div>`;
  }
  if (v.tipo === "duo") {
    return `<div class="lp-visual lp-visual--duo">
          <div class="lp-visual__glow" aria-hidden="true"></div>
          <div class="lp-visual__placa">${placaClassica(pre, null, null, true)}</div>
          <div class="lp-visual__tech" data-plate="${v.placa.modelo}" data-cor="${v.placa.cor}" aria-hidden="true"></div>
        </div>`;
  }
  if (v.tipo === "fotos") {
    return `<div class="lp-visual lp-visual--fotos">
          <div class="lp-visual__glow" aria-hidden="true"></div>
          <img class="lp-visual__f1" src="${pre}${v.fotos[0]}" alt="Cartão NFC de avaliação Google, face preta, na base de madeira" width="900" height="900" decoding="async" fetchpriority="high">
          <img class="lp-visual__f2" src="${pre}${v.fotos[1]}" alt="Cartão NFC de avaliação Google, face branca, na base de madeira" width="900" height="900" decoding="async">
        </div>`;
  }
  return `<div class="lp-visual lp-visual--solo">
          <div class="lp-visual__glow" aria-hidden="true"></div>
          <div class="lp-visual__tech${v.modelo === "multilink" ? " is-tall" : ""}" data-plate="${v.modelo}" data-cor="${v.cor}" aria-hidden="true"></div>
        </div>`;
}

const CHECK = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="m5 10.5 3 3 7-7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const SETA = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h11m-4-4 4 4-4 4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const WHATS_ICO = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 4a12 12 0 0 0-10.4 18L4 28l6.2-1.6A12 12 0 1 0 16 4Z" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/></svg>';
// Link de WhatsApp que já funciona sem JavaScript (o main.js reescreve com o mesmo endereço)
const aWhats = (msg, cls, texto, medir) => `<a class="${cls}" data-whats="${esc(msg)}"${medir ? ` data-medir="${medir}"` : ""} href="${esc(whatsHref(msg))}" target="_blank" rel="noopener">${texto}</a>`;

/* ---------- Página principal ---------- */
let html = ler("index.html");
const faqHome = [...html.matchAll(/<details[^>]*>\s*<summary>([\s\S]*?)<\/summary>\s*<p>([\s\S]*?)<\/p>\s*<\/details>/g)]
  .map((m) => ({ q: m[1].trim(), a: semTags(m[2]).trim() }));

// Todas as páginas geradas, para menus, relacionados, sitemap e llms.txt
const HUB = { slug: "produtos", menu: "Todos os produtos", resumo: "Plaquinhas, cartão, personalizada e display multi-link, com preços." };
const todas = [HUB, ...PRODUTO_PAGINAS, ...PAGINAS, ...INSTITUCIONAIS];
const acharPagina = (slug) => todas.find((x) => x.slug === slug);

// Linha de produtos (home e /produtos/): cartões estáticos, legíveis sem JavaScript
function cartaoLinha(pre, d) {
  return `<a class="linha__card" href="${pre}${d.pagina}">
            <span class="linha__foto${d.claro ? " linha__foto--claro" : ""}">${d.midia}</span>
            <span class="linha__txt"><b>${esc(d.nome)}</b><span>${esc(d.resumo)}</span></span>
            <span class="linha__preco">${d.de ? "a partir de " : ""}<b>${brl(d.preco)}</b></span>
            <span class="linha__cta">Ver detalhes ${SETA}</span>
          </a>`;
}
function linhaProdutos(pre) {
  const img = (src, alt, w, h, extra = "") => `<img src="${pre}${src}" alt="${esc(alt)}" width="${w}" height="${h}" loading="lazy" decoding="async"${extra}>`;
  const cards = [
    { pagina: CLASSICA.pagina, nome: "Placa de avaliação Google", resumo: "Acrílico 3 mm, 10 × 10 ou 10 × 15 cm em L, NFC e QR code.", preco: Math.min(...CLASSICA.tamanhos.map((t) => t.preco)), de: CLASSICA.tamanhos.length > 1, midia: placaClassica(pre) },
    { pagina: CARTAO.pagina, nome: "Cartão NFC avaliação Google", resumo: "Dupla face, preta e branca, com base de madeira inclusa.", preco: CARTAO.preco, midia: img(CARTAO.fotos[0].src, CARTAO.fotos[0].alt, 900, 900) },
    { pagina: PERSO.pagina, nome: "Placa NFC personalizada", resumo: "Com o seu logo, as suas cores e o seu texto.", preco: Math.min(...PERSO.tamanhos.map((t) => t.preco)), de: true, claro: true, midia: img(PERSO.foto.src, PERSO.foto.alt, PERSO.foto.w, PERSO.foto.h) },
    { pagina: multilink.pagina, nome: "Display NFC multi-link", resumo: "Cardápio, Wi-Fi, Pix e redes numa página só, na mesa.", preco: multilink.preco, midia: img("assets/produtos/multilink.webp", "Display de mesa NFC multi-link, 10 × 15 cm, com base", 800, 800) },
  ];
  return cards.map((d) => cartaoLinha(pre, d)).join("\n          ");
}
function blocoLinhaHome() {
  return `    <section class="section section--tight" id="caminhos" aria-labelledby="tituloCaminhos">
      <div class="wrap">
        <h2 class="sr-only" id="tituloCaminhos">Para quem é a mstag</h2>
        <div class="caminhos">
          <article class="caminho">
            <p class="eyebrow">Para o seu negócio</p>
            <h3>Compre pronta para usar</h3>
            <p>A plaquinha chega com o seu link gravado e testada. A partir de ${brl(menor)}, com produção em ${esc(COMERCIAL.prazoProducao)} e envio para todo o Brasil.</p>
            <div class="caminho__ctas"><a class="btn btn--primary" href="#produtos">Ver produtos e preços ${SETA}</a><a class="btn btn--ghost" href="#como-funciona">Como funciona</a></div>
          </article>
          <article class="caminho caminho--revenda">
            <p class="eyebrow eyebrow--inv">Para revender</p>
            <h3>Revenda com painel próprio</h3>
            <p>Lote a partir de ${REV.minimo} unidades, misturando modelos e cores. Você configura cada placa na hora da venda, no painel sem mensalidade.</p>
            <div class="caminho__ctas"><a class="btn btn--light" href="revenda-plaquinha-nfc/">Conhecer a revenda ${SETA}</a></div>
          </article>
        </div>
      </div>
    </section>

    <section class="section" id="linha">
      <div class="wrap">
        <header class="section__head section__head--row">
          <div>
            <p class="eyebrow">Principais produtos</p>
            <h2>Escolha pelo uso</h2>
          </div>
          <p class="section__lead">Cada produto tem a sua página com medidas, material, o que acompanha, prazos e dúvidas. <a href="produtos/">Ver todos os produtos</a>.</p>
        </header>
        <div class="linha">
          ${linhaProdutos("")}
        </div>
      </div>
    </section>
`;
}

const org = {
  "@type": "Organization",
  "@id": url("#empresa"),
  name: LOJA.nome,
  url: url(""),
  logo: url("assets/logo/mstag-preto-azul.png"),
  description: `A ${LOJA.nome} vende plaquinhas e cartões NFC com QR code para avaliação no Google, Instagram, WhatsApp, cardápio, Wi-Fi e Pix, com envio para todo o Brasil.`,
  email: LOJA.email,
  sameAs: [`https://instagram.com/${LOJA.instagram}`],
  contactPoint: { "@type": "ContactPoint", contactType: "vendas", telephone: telefone, email: LOJA.email, areaServed: "BR", availableLanguage: "pt-BR" },
  parentOrganization: {
    "@type": "Organization", name: LOJA.empresa.nome, legalName: LOJA.empresa.razaoSocial, taxID: LOJA.empresa.cnpj, url: LOJA.empresa.site,
    address: { "@type": "PostalAddress", addressLocality: LOJA.empresa.cidade.split("-")[0], addressRegion: LOJA.empresa.cidade.split("-")[1], addressCountry: "BR" },
  },
};
html = trocarEntre(html, "<!--SEO-JSONLD-START", "<!--SEO-JSONLD-END-->", scriptLD([
  org,
  { "@type": "WebSite", "@id": url("#site"), url: url(""), name: LOJA.nome, inLanguage: "pt-BR", publisher: { "@id": url("#empresa") } },
  {
    "@type": "WebPage", "@id": url("#pagina"), url: url(""), inLanguage: "pt-BR",
    name: "Plaquinha NFC para avaliação no Google e Instagram",
    isPartOf: { "@id": url("#site") }, about: { "@id": url("#empresa") }, dateModified: DATA_MOD,
    hasPart: todas.map((p) => ({ "@type": "WebPage", url: url(p.slug + "/"), name: semTags(p.menu) })),
  },
  listaLD("Plaquinhas e cartões NFC da mstag", catalogo),
  faqLD(faqHome),
]));
html = trocarEntre(html, "<!--SEO-LINHA-START", "<!--SEO-LINHA-END-->", blocoLinhaHome());
html = trocarEntre(html, "<!--SEO-PRECOS-START", "<!--SEO-PRECOS-END-->", tabelaPrecos(catalogo));
html = trocarEntre(html, "<!--SEO-GUIAS-START", "<!--SEO-GUIAS-END-->",
  "        <ul>\n" + PAGINAS.map((p) => `          <li><a href="${p.slug}/">${esc(p.menu)}</a></li>\n`).join("") + "        </ul>\n");
html = trocarEntre(html, "<!--SEO-PRODUTOS-RODAPE-START", "<!--SEO-PRODUTOS-RODAPE-END-->",
  "        <ul>\n" + [HUB, ...PRODUTO_PAGINAS, { slug: CARTAO.pagina.replace(/\/$/, ""), curto: "Cartão NFC avaliação Google" }]
    .map((p) => `          <li><a href="${p.slug}/">${esc(p.curto || p.menu)}</a></li>\n`).join("") + "        </ul>\n");
html = trocarEntre(html, "<!--SEO-EMPRESA-START", "<!--SEO-EMPRESA-END-->",
  `      <p class="footer__copy muted">© <span id="ano">${hoje.slice(0, 4)}</span> ${esc(LOJA.nome)} · ${esc(LOJA.empresa.razaoSocial)} · CNPJ ${esc(LOJA.empresa.cnpj)} · ${esc(LOJA.empresa.cidade)}. Google, Instagram e WhatsApp são marcas de seus respectivos donos.</p>\n`);
// Valores comerciais citados no texto da página: <span data-c="revenda.minimo">6</span>
html = html.replace(/<span data-c="([\w.]+)">[^<]*<\/span>/g, (m, chave) => {
  const v = chave.split(".").reduce((o, k) => (o == null ? o : o[k]), COMERCIAL);
  if (v == null) throw new Error("data-c sem valor em COMERCIAL: " + chave);
  return `<span data-c="${chave}">${esc(v)}</span>`;
});
// Preço mínimo nas descrições do <head>
html = html.replace(/(A partir de|a partir de) R\$[  ][\d.]+,\d{2}/g, (m, a) => `${a} ${brl(menor)}`);
html = trocarEntre(html, "<!--SEO-AVISO-QTD-START", "<!--SEO-AVISO-QTD-END-->",
  `          <p class="muted small">Preços por unidade. Frete calculado separadamente, pelo CEP. Para ${COMERCIAL.consultaQuantidade} unidades ou mais, consulte o preço por quantidade; para revender, o pedido mínimo é de ${REV.minimo} unidades.</p>\n`);
html = trocarEntre(html, "<!--SEO-ATACADO-START", "<!--SEO-ATACADO-END-->", faixaAtacado(""));
gravar("index.html", comData(url(""), html));
html = ler("index.html");

function faixaAtacado(pre) {
  return `        <div class="atacado-faixa">
          <div>
            <b>Vai comprar ${COMERCIAL.consultaQuantidade} unidades ou mais para o seu negócio?</b>
            <span>Consulte o preço por quantidade no WhatsApp.</span>
            <a class="atacado-faixa__revenda" href="${pre}revenda-plaquinha-nfc/">Quer revender? Lote a partir de ${REV.minimo} unidades, com painel sem mensalidade →</a>
          </div>
          ${aWhats(`Olá! 👋 Quero consultar o preço por quantidade da mstag (${COMERCIAL.consultaQuantidade} unidades ou mais).`, "btn btn--whats", "Falar no WhatsApp", "quantidade")}
        </div>
`;
}

/* ---------- Moldura comum das páginas geradas ---------- */
const cabeca = html.slice(0, html.lastIndexOf("\n", html.indexOf("<title>")) + 1); // doctype, charset, viewport
const fontes = (html.match(/  <link rel="preconnect"[\s\S]*?<link rel="stylesheet" href="https:\/\/fonts[^>]*>\n/) || [""])[0];
const topo = entre(html, "<!--PARCIAL-TOPO-START", "<!--PARCIAL-TOPO-END-->");
const rodape = entre(html, "<!--PARCIAL-RODAPE-START", "<!--PARCIAL-RODAPE-END-->");
const faixaSpecs = (html.match(/    <section class="specs"[\s\S]*?<\/section>\n/) || [""])[0];

// Ajusta caminhos do topo e do rodapé para uma página em subpasta (pre = "../" ou "../../")
function paraNivel(trecho, pre, slugAtual) {
  return trecho
    .replace(/(src|href)="(?!https?:|#|\.\.\/|\/|mailto:|tel:|data:)([^"]+)"/g, `$1="${pre}$2"`)
    .replace(/href="#topo"/g, `href="${pre}"`)
    .replace(/href="#(como-funciona|personalize|produtos|duvidas)"/g, `href="${pre}#$1"`)
    .replace(new RegExp(`href="${pre.replace(/\./g, "\\.")}${slugAtual}/"`, "g"), `href="${pre}${slugAtual}/" aria-current="page"`);
}
function cabecalho({ titulo, descricao, endereco, og, pre, ogTitulo }) {
  return `${cabeca}  <title>${esc(titulo)}</title>
  <meta name="description" content="${esc(descricao)}">
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">
  <link rel="canonical" href="${endereco}">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="pt_BR">
  <meta property="og:site_name" content="${esc(LOJA.nome)}">
  <meta property="og:url" content="${endereco}">
  <meta property="og:title" content="${esc(ogTitulo)} | ${esc(LOJA.nome)}">
  <meta property="og:description" content="${esc(descricao)}">
  <meta property="og:image" content="${url(og)}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(ogTitulo)}">
  <meta name="twitter:description" content="${esc(descricao)}">
  <meta name="twitter:image" content="${url(og)}">
  <meta name="theme-color" content="#0B1220">
  <link rel="icon" href="${pre}favicon.ico" sizes="48x48">
  <link rel="icon" href="${pre}assets/logo/favicon-192.png" type="image/png" sizes="192x192">
  <link rel="apple-touch-icon" href="${pre}assets/logo/apple-touch-icon.png">
  <link rel="manifest" href="${pre}site.webmanifest">
${fontes}  <link rel="stylesheet" href="${pre}css/styles.css">
`;
}
function moldura({ slug, head, ld, corpo, pre }) {
  return `${head}${ld}</head>
<!-- Página gerada por tools/seo.mjs. Edite o conteúdo em tools/ e rode: node tools/seo.mjs -->
<body data-home="${pre}">
${paraNivel(topo, pre, slug)}
  <main id="conteudo">
${corpo}
  </main>

${paraNivel(rodape, pre, slug)}
  <script src="${pre}js/config.js"></script>
  <script src="${pre}js/main.js"></script>
</body>
</html>
`;
}
const nivel = (slug) => "../".repeat(slug.split("/").length);
const ogDe = (slug) => {
  const base = slug.split("/").pop();
  return fs.existsSync(path.join(raiz, `assets/og/${base}.jpg`)) ? `assets/og/${base}.jpg` : "assets/og-image.jpg";
};
function migalhas(pre, itens) {
  return `    <nav class="crumbs wrap" aria-label="Você está em">
      <ol>
        <li><a href="${pre}">Início</a></li>
${itens.map((x) => x.href ? `        <li><a href="${pre}${x.href}">${esc(x.nome)}</a></li>` : `        <li aria-current="page">${esc(x.nome)}</li>`).join("\n")}
      </ol>
    </nav>
`;
}
function secaoFaq(faq, assunto) {
  return `    <section class="section" id="duvidas">
      <div class="wrap faq">
        <header class="section__head">
          <p class="eyebrow">Dúvidas</p>
          <h2>Perguntas frequentes</h2>
          <p class="section__lead">Não achou a sua? Chame a gente no WhatsApp.</p>
          ${aWhats(`Olá! Tenho uma dúvida sobre: ${semTags(assunto)}.`, "btn btn--ghost", "Falar no WhatsApp", "duvidas")}
        </header>
        <div class="faq__list">
${faq.map((f, i) => `          <details${i === 0 ? " open" : ""}>
            <summary>${esc(f.q)}</summary>
            <p>${esc(semTags(f.a))}</p>
          </details>`).join("\n")}
        </div>
      </div>
    </section>
`;
}
function secaoRelacionados(pre, slugs, titulo = "Veja também") {
  const rel = slugs.map(acharPagina).filter(Boolean);
  if (!rel.length) return "";
  return `    <section class="section section--tight">
      <div class="wrap">
        <header class="section__head">
          <p class="eyebrow">${esc(titulo)}</p>
          <h2>Continue por aqui</h2>
        </header>
        <div class="related">
${rel.map((r) => `          <a class="related__card" href="${pre}${r.slug}/"><b>${esc(semTags(r.curto || r.menu))}</b><span>${esc(sub(r.resumo, r._min))}</span>${SETA}</a>`).join("\n")}
        </div>
      </div>
    </section>
`;
}
function secaoFinal(pre, titulo, texto, botoes) {
  return `    <section class="section section--tight">
      <div class="wrap">
        <div class="final">
          <div class="final__waves" aria-hidden="true"><i></i><i></i><i></i></div>
          <img class="final__logo" src="${pre}assets/logo/mstag-branco-azul.png" alt="mstag" width="608" height="160" loading="lazy">
          <h2>${esc(titulo)}</h2>
          <p>${esc(texto)}</p>
          <div class="hero__ctas">
            ${botoes}
          </div>
        </div>
      </div>
    </section>
`;
}
// Ficha, o que acompanha, dados, funcionamento e limitações (produto e cartão)
function secoesFicha(f, nome) {
  return `    <section class="section section--alt" id="ficha">
      <div class="wrap pp-grid">
        <div>
          <header class="section__head">
            <p class="eyebrow">Ficha do produto</p>
            <h2>Medidas, material e leitura</h2>
          </header>
          <div class="lp-table-wrap"><table class="lp-table lp-table--ficha">
            <tbody>
${f.ficha.map(([k, v]) => `              <tr><th scope="row">${esc(k)}</th><td>${esc(sub(v))}</td></tr>`).join("\n")}
            </tbody>
          </table></div>
        </div>
        <div>
          <header class="section__head">
            <p class="eyebrow">No pedido</p>
            <h2>O que acompanha</h2>
          </header>
          <ul class="ticks ticks--lg">
${f.inclui.map((i) => `            <li>${esc(i)}</li>`).join("\n")}
          </ul>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="wrap pp-grid">
        <div>
          <header class="section__head">
            <p class="eyebrow">Configuração</p>
            <h2>Como enviar os seus dados</h2>
          </header>
          <p class="pp-p">Depois de finalizar o carrinho, a conversa continua no WhatsApp. Lá você manda:</p>
          <ol class="lp-ol">
${f.dados.map((d) => `            <li>${esc(d)}</li>`).join("\n")}
          </ol>
        </div>
        <div>
          <header class="section__head">
            <p class="eyebrow">Prazos e frete</p>
            <h2>Quando chega</h2>
          </header>
          <ul class="lp-grid-list">
            <li><b>Produção</b><span>${esc(COMERCIAL.prazoProducao)} depois do pedido e do link confirmados.</span></li>
            <li><b>Frete</b><span>Calculado pelo seu CEP e informado no WhatsApp, antes do pagamento. Enviamos para todo o Brasil.</span></li>
            <li><b>Pagamento</b><span>${esc(COMERCIAL.pagamento)}, combinado no WhatsApp.</span></li>
          </ul>
        </div>
      </div>
    </section>

    <section class="section section--alt" id="funcionamento">
      <div class="wrap lp-sec">
        <header class="section__head">
          <p class="eyebrow">Como funciona</p>
          <h2>Como o link chega ao celular</h2>
        </header>
        <div class="prose">
${f.funcionamento.split("\n").map((l) => "          " + l).join("\n")}
          <div class="lp-callout"><b>Compatibilidade e limitações</b>
            <ul>
              <li>NFC: a maioria dos Android e o iPhone XS em diante, com a tela desbloqueada.</li>
              <li>QR code: qualquer celular com câmera, quando o produto tem QR code.</li>
${f.limitacoes.map((l) => `              <li>${esc(sub(l))}</li>`).join("\n")}
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section class="section section--tight">
      <div class="wrap">
        <div class="suporte">
          <div class="suporte__item"><b>Testada antes de sair</b><span>Cada chip é gravado e lido por nós.</span></div>
          <div class="suporte__item"><b>Link errado? A gente regrava</b><span>Fale com a gente pelo WhatsApp.</span></div>
          <div class="suporte__item"><b>Suporte direto</b><span>WhatsApp ${esc(LOJA.whatsappExibicao)}.</span></div>
          <div class="suporte__item"><b>Trocas e garantia</b><span>Conforme o Código de Defesa do Consumidor. <a href="__PRE__atendimento/">Ver atendimento</a></span></div>
        </div>
      </div>
    </section>
`;
}

/* ---------- Guias (páginas de busca) e revenda ---------- */
function gerarPagina(p) {
  const pre = nivel(p.slug);
  // semLoja: página sem grade de produtos e sem tabela de preços (ex.: revenda)
  const loja = !p.semLoja;
  const itens = loja ? doGrupo(p.mostrar) : [];
  const min = itens.length ? Math.min(...itens.map((c) => c.preco)) : 0;
  p._min = min;
  const cta = p.cta || {};
  const botao = (b, cls) => b.whats
    ? aWhats(b.whats, `btn ${cls}`, esc(b.texto), p.slug === "revenda-plaquinha-nfc" ? "revenda" : "")
    : `<a class="btn ${cls}" href="${esc(b.href)}"${/^https?:/.test(b.href) ? ' target="_blank" rel="noopener"' : ""}>${esc(b.texto)}${b.seta ? " " + SETA : ""}</a>`;
  const endereco = url(p.slug + "/");
  const og = ogDe(p.slug);
  const faq = p.faq.map(([q, a]) => ({ q: sub(q, min), a: sub(a, min) }));
  const descricao = sub(p.descricao, min);
  const ehCartao = p.slug + "/" === CARTAO.pagina;

  const ld = scriptLD([
    {
      "@type": "WebPage", "@id": endereco + "#pagina", url: endereco, name: p.titulo, description: descricao,
      inLanguage: "pt-BR", isPartOf: { "@id": url("#site") }, about: { "@id": url("#empresa") },
      breadcrumb: { "@id": endereco + "#migalhas" }, primaryImageOfPage: url(og), dateModified: DATA_MOD,
    },
    migalhasLD(endereco, [{ name: p.menu, item: endereco }]),
    // na página do cartão, o produto principal; nas demais, a lista do que é vendido ali
    ...(ehCartao ? [{ ...produtoLD(catalogo.find((c) => c.id === CARTAO.id)), image: CARTAO.fotos.map((f) => url(f.src)) }] : itens.length ? [listaLD(p.menu, itens)] : []),
    faqLD(faq),
  ]);

  const corpo = `${migalhas(pre, [{ nome: p.menu }])}
    <section class="hero lp-hero">
      <div class="wrap hero__in">
        <div class="hero__copy">
          <h1 class="hero__title">
            <span class="eyebrow hero__kicker"><span class="pulse" aria-hidden="true"></span> ${esc(sub(p.kicker))}</span>
            <span class="hero__big lp-big">${sub(p.h1)}</span>
          </h1>
          <p class="hero__lead">${sub(p.lead, min)}</p>
          <div class="hero__ctas">
            ${cta.topo ? botao(cta.topo[0], "btn--primary") : `<a class="btn btn--primary" href="#produtos">Ver modelos e preços ${SETA}</a>`}
            ${cta.topo ? botao(cta.topo[1], "btn--ghost") : aWhats(`Olá! Vim pela página "${p.menu}" e quero saber mais.`, "btn btn--ghost", "Falar no WhatsApp", "topo")}
          </div>
          <ul class="hero__proof">
${p.destaques.map((d) => `            <li>${CHECK}${esc(sub(d))}</li>`).join("\n")}
          </ul>
        </div>
        ${visual(p.visual, pre)}
      </div>
    </section>

${faixaSpecs}
    <section class="section" id="como-funciona">
      <div class="wrap">
        <header class="section__head">
          <p class="eyebrow">Como funciona</p>
          <h2>${esc(p.passosTitulo || "Do pedido ao balcão em três passos")}</h2>
        </header>
        <ol class="steps steps--text">
${p.passos.map(([t, d], i) => `          <li class="step"><span class="step__n mono">${i + 1}</span><h3>${esc(sub(t))}</h3><p>${esc(sub(d))}</p></li>`).join("\n")}
        </ol>
      </div>
    </section>

${p.secoes.map((s, i) => `    <section class="section${i % 2 === 0 ? " section--alt" : ""}">
      <div class="wrap lp-sec">
        <header class="section__head">
          <p class="eyebrow">${esc(s.eyebrow)}</p>
          <h2>${esc(s.titulo)}</h2>
        </header>
        <div class="prose">
${sub(s.html, min).split("\n").map((l) => "          " + l).join("\n")}
        </div>
      </div>
    </section>
`).join("\n")}
${ehCartao ? secoesFicha(FICHA_CARTAO, p.menu).split("__PRE__").join(pre) : ""}${loja ? `    <section class="section" id="produtos">
      <div class="wrap">
        <header class="section__head section__head--row">
          <div>
            <p class="eyebrow">Modelos</p>
            <h2>Modelos e preços</h2>
          </div>
          <p class="section__lead">Todos chegam com o seu link gravado e testado. Monte o carrinho e finalize pelo WhatsApp.</p>
        </header>
        <div class="grid-products" id="listaProdutos" data-mostrar="${p.mostrar.join(",")}"></div>
${faixaAtacado(pre)}      </div>
    </section>

    <section class="section section--tight">
      <div class="wrap guide">
        <div class="guide__text">
          <p class="eyebrow">Preços</p>
          <h2>Quanto custa</h2>
          <p class="guide__answer">Os modelos desta página vão de ${brl(min)} a ${brl(Math.max(...itens.map((c) => c.preco)))} por unidade, já com o seu link gravado.</p>
          <p>O frete é calculado separadamente, pelo seu CEP, no atendimento pelo WhatsApp. O pagamento pode ser feito por ${esc(COMERCIAL.pagamento)}, e enviamos para todo o Brasil.</p>
          <p>Vai comprar ${COMERCIAL.consultaQuantidade} unidades ou mais? Consulte o preço por quantidade pelo WhatsApp. Para revender, veja o <a href="${pre}revenda-plaquinha-nfc/">programa de revenda</a>.</p>
        </div>
        <aside class="price-card" aria-label="Tabela de preços">
${tabelaPrecos(itens, "          ", pre)}          <a class="btn btn--primary btn--block" href="#produtos">Escolher o meu modelo</a>
        </aside>
      </div>
    </section>
` : ""}
${secaoFaq(faq, p.menu)}
${secaoRelacionados(pre, p.relacionados, "Veja também")}
${secaoFinal(pre, cta.finalTitulo || "Pronto para colocar no balcão?", cta.finalTexto || "Escolha o modelo, mande o seu link e receba a plaquinha gravada e testada.",
    cta.final ? botao(cta.final[0], "btn--light btn--lg") + "\n            " + botao(cta.final[1], "btn--outline-light btn--lg")
      : `<a class="btn btn--light btn--lg" href="#produtos">Comprar agora</a>\n            <a class="btn btn--outline-light btn--lg" href="${pre}produtos/">Ver todos os produtos</a>`)}`;

  const head = cabecalho({ titulo: sub(p.titulo), descricao, endereco, og, pre, ogTitulo: semTags(sub(p.h1)) });
  gravar(`${p.slug}/index.html`, comData(endereco, moldura({ slug: p.slug, head, ld, corpo, pre })));
  return { ...p, endereco, min, itens, faq, descricaoFinal: descricao };
}

/* ---------- Páginas de produto ---------- */
// Cores que não existem no primeiro tamanho, ex.: "Preto e cinza só em 10 × 15 cm em L."
function notaCores(t0) {
  return CLASSICA.cores.filter((c) => !CLASSICA.imagens[t0.id][c.id])
    .map((c) => `<span class="opt__note">${esc(c.rotulo)} só em ${CLASSICA.tamanhos.filter((t) => CLASSICA.imagens[t.id][c.id]).map((t) => t.rotulo).join(" ou ")}.</span>`).join("");
}
function opcoesCompra(pp) {
  if (pp.produto === "classica") {
    const t0 = CLASSICA.tamanhos[0], c0 = CLASSICA.cores[0];
    return {
      tipo: "classica", preco: t0.preco,
      midia: placaClassica(nivel(pp.slug), t0.id, c0.id, true), alto: false,
      opts: `<div class="opt"><span class="opt__label">Tamanho</span><div class="seg" role="group" aria-label="Tamanho">${CLASSICA.tamanhos.map((t, i) => `<button type="button" data-tam="${t.id}" aria-pressed="${i ? "false" : "true"}"><b>${t.rotulo}</b><small>${esc(t.uso)} · ${brl(t.preco)}</small></button>`).join("")}</div></div>
            <div class="opt"><span class="opt__label">Cor · <b data-nome-cor>${esc(c0.rotulo)}</b></span><div class="colors" role="group" aria-label="Cor">${CLASSICA.cores.map((c, i) => `<button type="button" class="color${CLASSICA.imagens[t0.id][c.id] ? "" : " is-off"}" data-ccor="${c.id}" aria-pressed="${i ? "false" : "true"}" aria-label="${esc(c.rotulo)}"><span class="dot2" style="--a:${c.amostra[0]};--b:${c.amostra[1]}"></span></button>`).join("")}</div>${notaCores(t0)}</div>`,
    };
  }
  if (pp.produto === "personalizada") {
    const t0 = PERSO.tamanhos[0];
    return {
      tipo: "personalizada", preco: t0.preco, alto: true,
      midia: `<figure class="pp__figura"><img src="${nivel(pp.slug)}${PERSO.foto.src}" alt="${esc(PERSO.foto.alt)}" width="${PERSO.foto.w}" height="${PERSO.foto.h}" fetchpriority="high" decoding="async"><figcaption>Personalizada entregue: Ótica Família Zonatto, 10 × 15 cm.</figcaption></figure>`,
      opts: `<div class="opt"><span class="opt__label">Tamanho</span><div class="seg seg--3" role="group" aria-label="Tamanho">${PERSO.tamanhos.map((t, i) => `<button type="button" data-tam="${t.id}" aria-pressed="${i ? "false" : "true"}"><b>${t.rotulo}</b><small>${esc(t.uso)} · ${brl(t.preco)}${t.soPix ? " no Pix" : ""}</small></button>`).join("")}</div></div>`,
    };
  }
  if (pp.produto === "multilink") {
    const cores = [["dark", "Preto fosco"], ["light", "Branco"], ["clear", "Cristal"]];
    return {
      tipo: "multilink", preco: multilink.preco, alto: true,
      midia: `<img src="${nivel(pp.slug)}assets/produtos/multilink.webp" alt="Display de mesa NFC multi-link, 10 × 15 cm, com base" width="800" height="800" fetchpriority="high" decoding="async">`,
      opts: `<div class="opt"><span class="opt__label">Acabamento</span><div class="chips-row" role="group" aria-label="Acabamento">${cores.map(([id, r]) => `<button type="button" class="chip-btn" data-acab="${id}" aria-pressed="${id === multilink.visual.cor ? "true" : "false"}"><span class="swatch__dot swatch__dot--${id}"></span>${r}</button>`).join("")}</div></div>`,
    };
  }
  throw new Error("Produto desconhecido: " + pp.produto);
}
function gerarProduto(pp) {
  const pre = nivel(pp.slug);
  const endereco = url(pp.slug + "/");
  const og = ogDe(pp.slug);
  const itens = doGrupo([pp.produto]);
  const min = Math.min(...itens.map((c) => c.preco));
  pp._min = min;
  const descricao = sub(pp.descricao, min);
  const faq = pp.faq.map(([q, a]) => ({ q: sub(q, min), a: sub(a, min) }));
  const o = opcoesCompra(pp);
  const parc = COMERCIAL.parcelas > 1 ? `ou ${COMERCIAL.parcelas}× de ${brl(o.preco / COMERCIAL.parcelas)}` : `no ${COMERCIAL.pagamento}`;
  const imagens = [...new Set(itens.map((c) => c.imagem).filter(Boolean))].map(url);
  const produto = {
    "@type": "Product", "@id": endereco + "#produto", name: semTags(pp.menu), description: descricao,
    image: imagens, brand: { "@type": "Brand", name: LOJA.nome }, category: "Plaquinha NFC",
    offers: itens.length > 1
      ? { "@type": "AggregateOffer", priceCurrency: "BRL", lowPrice: min.toFixed(2), highPrice: Math.max(...itens.map((c) => c.preco)).toFixed(2), offerCount: itens.length, availability: "https://schema.org/MadeToOrder", url: endereco, seller: { "@id": url("#empresa") } }
      : { "@type": "Offer", price: min.toFixed(2), priceCurrency: "BRL", availability: "https://schema.org/MadeToOrder", url: endereco, seller: { "@id": url("#empresa") } },
  };
  const ld = scriptLD([
    { "@type": "WebPage", "@id": endereco + "#pagina", url: endereco, name: sub(pp.titulo), description: descricao, inLanguage: "pt-BR", isPartOf: { "@id": url("#site") }, breadcrumb: { "@id": endereco + "#migalhas" }, mainEntity: { "@id": endereco + "#produto" }, dateModified: DATA_MOD },
    migalhasLD(endereco, [{ name: "Produtos", item: url("produtos/") }, { name: semTags(pp.curto), item: endereco }]),
    produto,
    faqLD(faq),
  ]);
  const corpo = `${migalhas(pre, [{ nome: "Produtos", href: "produtos/" }, { nome: pp.curto }])}
    <section class="pp">
      <div class="wrap pp__in">
        <div class="pp__media">
          <div class="pp__foto${o.alto ? " is-tall" : ""}" data-foto-principal>${o.midia}</div>
        </div>
        <div class="pp__info">
          <p class="eyebrow">${esc(pp.kicker)}</p>
          <h1 class="pp__title">${pp.h1}</h1>
          <p class="pp__lead">${esc(sub(pp.lead, min))}</p>
          <div class="pp__buy" data-compra="${o.tipo}">
            <div class="opts">
            ${o.opts}
            </div>
            <div class="pp__price"><b data-preco>${brl(o.preco)}</b><small data-parcela>${parc}</small><small class="price__frete">+ frete calculado pelo CEP</small></div>
            <div class="pp__ctas">
              <button class="btn btn--primary btn--lg" type="button" data-comprar>Adicionar ao carrinho</button>
              ${aWhats(`Olá! Tenho uma dúvida sobre: ${semTags(pp.curto)}.`, "btn btn--ghost btn--lg", "Tirar dúvida no WhatsApp", "produto")}
            </div>
            <ul class="pp__garantias">
              <li>${CHECK}Produção em ${esc(COMERCIAL.prazoProducao)}</li>
              <li>${CHECK}Envio para todo o Brasil</li>
              <li>${CHECK}Pagamento por ${esc(COMERCIAL.pagamento)}</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

${secoesFicha(pp, pp.curto).split("__PRE__").join(pre)}
${secaoFaq(faq, pp.curto)}
${secaoRelacionados(pre, pp.relacionados, "Guias e produtos")}
${secaoFinal(pre, "Pronto para colocar no balcão?", "Adicione ao carrinho, finalize pelo WhatsApp e receba a plaquinha gravada e testada.",
    `<a class="btn btn--light btn--lg" href="#conteudo">Escolher opções</a>\n            <a class="btn btn--outline-light btn--lg" href="${pre}produtos/">Ver outros produtos</a>`)}`;
  const head = cabecalho({ titulo: sub(pp.titulo), descricao, endereco, og, pre, ogTitulo: semTags(pp.h1) });
  gravar(`${pp.slug}/index.html`, comData(endereco, moldura({ slug: pp.slug, head, ld, corpo, pre })));
  return { ...pp, endereco, min, descricaoFinal: descricao };
}

/* ---------- /produtos/ (todos os produtos) ---------- */
function gerarHub() {
  const pre = "../";
  const endereco = url("produtos/");
  const descricao = `Todos os produtos da ${LOJA.nome}: placa de avaliação Google, cartão NFC, placa personalizada, display multi-link e Linha Tech, de ${brl(menor)} a ${brl(maior)}.`;
  const ld = scriptLD([
    { "@type": "CollectionPage", "@id": endereco + "#pagina", url: endereco, name: "Produtos mstag", description: descricao, inLanguage: "pt-BR", isPartOf: { "@id": url("#site") }, breadcrumb: { "@id": endereco + "#migalhas" }, dateModified: DATA_MOD },
    migalhasLD(endereco, [{ name: "Produtos", item: endereco }]),
    listaLD("Produtos mstag", catalogo),
  ]);
  const corpo = `${migalhas(pre, [{ nome: "Produtos" }])}
    <section class="section section--first">
      <div class="wrap">
        <header class="section__head">
          <p class="eyebrow">Produtos</p>
          <h1 class="pp__title">Plaquinhas e cartões NFC</h1>
          <p class="section__lead">Todos chegam com o seu link gravado e testado, com NFC e, nas placas, QR code. Produção em ${esc(COMERCIAL.prazoProducao)}, frete pelo CEP e envio para todo o Brasil.</p>
        </header>
        <div class="linha">
          ${linhaProdutos(pre)}
        </div>
      </div>
    </section>

    <section class="section section--alt" id="produtos">
      <div class="wrap">
        <header class="section__head section__head--row">
          <div>
            <p class="eyebrow">Comprar</p>
            <h2>Todos os modelos, prontos para o carrinho</h2>
          </div>
          <p class="section__lead">Inclui a Linha Tech (Google, Instagram, WhatsApp) e o Kit com três plaquinhas. Monte o carrinho e finalize pelo WhatsApp.</p>
        </header>
        <div class="grid-products" id="listaProdutos"></div>
${faixaAtacado(pre)}      </div>
    </section>

    <section class="section section--tight">
      <div class="wrap guide">
        <div class="guide__text">
          <p class="eyebrow">Preços</p>
          <h2>Tabela de preços</h2>
          <p class="guide__answer">De ${brl(menor)} a ${brl(maior)} por unidade, com o seu link gravado. O frete é calculado à parte, pelo CEP.</p>
          <p>Padrão ou personalizada? A placa padrão (Linha Clássica) tem o design da mstag e sai mais rápido de escolher. A personalizada leva o seu logo, as suas cores e o seu texto.</p>
          <p>Precisa de vários links na mesma placa, como Google e Instagram? O display multi-link abre uma página com todos eles.</p>
        </div>
        <aside class="price-card" aria-label="Tabela de preços">
${tabelaPrecos(catalogo, "          ", pre)}        </aside>
      </div>
    </section>
${secaoRelacionados(pre, ["plaquinha-avaliacao-google", "plaquinha-nfc", "revenda-plaquinha-nfc"], "Guias")}`;
  const head = cabecalho({ titulo: `Produtos: plaquinhas e cartões NFC com preços | ${LOJA.nome}`, descricao, endereco, og: "assets/og-image.jpg", pre, ogTitulo: "Plaquinhas e cartões NFC" });
  gravar("produtos/index.html", comData(endereco, moldura({ slug: "produtos", head, ld, corpo, pre })));
  return { ...HUB, endereco, descricaoFinal: descricao };
}

/* ---------- Empresa e atendimento ---------- */
function gerarInstitucional(ip) {
  const pre = nivel(ip.slug);
  const endereco = url(ip.slug + "/");
  const descricao = sub(ip.descricao);
  const extra = ip.slug === "sobre"
    ? [{ "@type": "AboutPage", "@id": endereco + "#pagina", url: endereco, name: sub(ip.titulo), description: descricao, inLanguage: "pt-BR", isPartOf: { "@id": url("#site") }, about: { "@id": url("#empresa") }, breadcrumb: { "@id": endereco + "#migalhas" }, dateModified: DATA_MOD }]
    : [{ "@type": "WebPage", "@id": endereco + "#pagina", url: endereco, name: sub(ip.titulo), description: descricao, inLanguage: "pt-BR", isPartOf: { "@id": url("#site") }, breadcrumb: { "@id": endereco + "#migalhas" }, dateModified: DATA_MOD }];
  const ld = scriptLD([...extra, migalhasLD(endereco, [{ name: ip.menu, item: endereco }])]);
  const corpo = `${migalhas(pre, [{ nome: ip.menu }])}
    <section class="section section--first">
      <div class="wrap">
        <header class="section__head">
          <p class="eyebrow">${esc(ip.kicker)}</p>
          <h1 class="pp__title">${sub(ip.h1)}</h1>
          <p class="section__lead">${esc(sub(ip.lead))}</p>
        </header>
      </div>
    </section>
${ip.secoes.map((s, i) => `    <section class="section${i % 2 === 0 ? " section--alt" : ""}">
      <div class="wrap lp-sec">
        <header class="section__head">
          <p class="eyebrow">${esc(s.eyebrow)}</p>
          <h2>${esc(sub(s.titulo))}</h2>
        </header>
        <div class="prose">
${sub(s.html).replace(/<a data-whats="([^"]*)"([^>]*) href="#"/g, (m, msg, resto) => `<a data-whats="${msg}"${resto} href="${esc(whatsHref(msg))}"`).split("\n").map((l) => "          " + l).join("\n")}
        </div>
      </div>
    </section>
`).join("\n")}
${secaoRelacionados(pre, ip.relacionados)}
${secaoFinal(pre, "Ficou alguma dúvida?", "Chame a gente no WhatsApp. O atendimento é direto com a equipe da mstag.",
    aWhats(`Olá! Vim pela página ${ip.menu} da mstag.`, "btn btn--light btn--lg", "Falar no WhatsApp", ip.slug) + `\n            <a class="btn btn--outline-light btn--lg" href="${pre}produtos/">Ver produtos</a>`)}`;
  const head = cabecalho({ titulo: sub(ip.titulo), descricao, endereco, og: "assets/og-image.jpg", pre, ogTitulo: semTags(sub(ip.h1)) });
  gravar(`${ip.slug}/index.html`, comData(endereco, moldura({ slug: ip.slug, head, ld, corpo, pre })));
  return { ...ip, endereco, descricaoFinal: descricao };
}

const geradas = [gerarHub(), ...PRODUTO_PAGINAS.map(gerarProduto), ...PAGINAS.map(gerarPagina), ...INSTITUCIONAIS.map(gerarInstitucional)];

/* ---------- Página 404 (usada pelo .htaccess) ---------- */
// Pode ser exibida em qualquer endereço, então usa caminhos a partir da raiz do site
function paraRaiz(trecho) {
  return trecho
    .replace(/(src|href)="(?!https?:|#|\/|mailto:|tel:|data:)([^"]+)"/g, '$1="/$2"')
    .replace(/href="#([^"]+)"/g, 'href="/#$1"');
}
gravar("404.html", `${cabeca}  <title>Página não encontrada | ${esc(LOJA.nome)}</title>
  <meta name="robots" content="noindex, follow">
  <meta name="theme-color" content="#0B1220">
  <link rel="icon" href="/favicon.ico" sizes="48x48">
  <link rel="icon" href="/assets/logo/favicon-192.png" type="image/png" sizes="192x192">
  <link rel="apple-touch-icon" href="/assets/logo/apple-touch-icon.png">
  <link rel="manifest" href="/site.webmanifest">
${fontes}  <link rel="stylesheet" href="/css/styles.css">
</head>
<!-- Página gerada por tools/seo.mjs. Edite lá e rode: node tools/seo.mjs -->
<body data-home="/">
${paraRaiz(topo).replace('href="/#conteudo"', 'href="#conteudo"')}
  <main id="conteudo">
    <section class="section">
      <div class="wrap">
        <header class="section__head">
          <p class="eyebrow">Erro 404</p>
          <h1 class="nf__title">Essa página não existe ou mudou de lugar</h1>
          <p class="section__lead">Pode ter sido um link antigo ou um erro de digitação. As plaquinhas continuam aqui.</p>
          <div class="hero__ctas">
            <a class="btn btn--primary" href="/produtos/">Ver os produtos ${SETA}</a>
            <a class="btn btn--ghost" href="/">Ir para a página inicial</a>
          </div>
        </header>
        <p class="eyebrow">Talvez você esteja procurando</p>
        <div class="related nf__related">
${todas.map((r) => `          <a class="related__card" href="/${r.slug}/"><b>${esc(semTags(r.curto || r.menu))}</b><span>${esc(sub(r.resumo, r._min))}</span>${SETA}</a>`).join("\n")}
        </div>
      </div>
    </section>
  </main>

${paraRaiz(rodape)}
  <script src="/js/config.js"></script>
  <script src="/js/main.js"></script>
</body>
</html>
`);

/* ---------- sitemap, robots, llms ---------- */
const imagensDe = (g) => {
  if (g.produto === "classica") return Object.values(CLASSICA.imagens).flatMap((o) => Object.values(o));
  if (g.produto === "personalizada") return [PERSO.foto.src];
  if (g.produto === "multilink") return ["assets/produtos/multilink.webp"];
  if (g.slug + "/" === CARTAO.pagina) return CARTAO.fotos.map((f) => f.src);
  return [];
};
gravar("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>${url("")}</loc>
    <lastmod>${registro[url("")].data}</lastmod>
  </url>
${geradas.map((g) => `  <url>
    <loc>${g.endereco}</loc>
    <lastmod>${registro[g.endereco].data}</lastmod>
${imagensDe(g).map((i) => `    <image:image><image:loc>${url(i)}</image:loc></image:image>\n`).join("")}  </url>`).join("\n")}
</urlset>
`);
gravar(REG, JSON.stringify(registro, null, 2) + "\n");

gravar("robots.txt", `# Buscadores e assistentes de IA são bem-vindos
User-agent: *
Allow: /

# Assistentes de IA (liberados de forma explícita)
User-agent: GPTBot
Allow: /
User-agent: OAI-SearchBot
Allow: /
User-agent: ChatGPT-User
Allow: /
User-agent: ClaudeBot
Allow: /
User-agent: Claude-SearchBot
Allow: /
User-agent: PerplexityBot
Allow: /
User-agent: Google-Extended
Allow: /

Sitemap: ${url("sitemap.xml")}
`);

gravar("llms.txt", `# ${LOJA.nome}

> A ${LOJA.nome} vende plaquinhas e cartões NFC com QR code para negócios: avaliação no Google, Instagram, WhatsApp, cardápio digital, Wi-Fi e Pix. O cliente aproxima o celular (ou aponta a câmera) e o link abre na hora, sem aplicativo. Preços de ${brl(menor)} a ${brl(maior)}, com envio para todo o Brasil. A ${LOJA.nome} é uma marca da ${LOJA.empresa.razaoSocial} (CNPJ ${LOJA.empresa.cnpj}), de ${LOJA.empresa.cidade} (${LOJA.empresa.site}).

## Contato e compra

- Site: ${url("")}
- WhatsApp (pedidos e dúvidas): ${LOJA.whatsappExibicao || telefone} · https://wa.me/${LOJA.whatsapp}
- Instagram: https://instagram.com/${LOJA.instagram}
- Como comprar: monte o carrinho no site e finalize pelo WhatsApp. Produção em ${COMERCIAL.prazoProducao}. Frete calculado pelo CEP. Pagamento por ${COMERCIAL.pagamento}.
- Pedidos em quantidade: a partir de ${COMERCIAL.consultaQuantidade} unidades, preço sob consulta no WhatsApp.
- Revenda: pedido mínimo de ${REV.minimo} unidades, modelos e cores misturados, painel do revendedor sem mensalidade.

## Páginas

${geradas.map((g) => `- [${semTags(g.curto || g.menu)}](${g.endereco}): ${g.descricaoFinal}`).join("\n")}

## Produtos e preços

${catalogo.map((c) => `- **${c.nome}**: ${brl(c.preco)}.${c.detalhe ? " " + c.detalhe + "." : ""} ${c.descricao}`).join("\n")}

## Perguntas frequentes

${faqHome.map((f) => `### ${f.q}\n\n${f.a}`).join("\n\n")}
`);

console.log(`SEO atualizado: ${catalogo.length} ofertas, ${faqHome.length} perguntas na página principal, ${geradas.length} páginas geradas (${SITE})`);
