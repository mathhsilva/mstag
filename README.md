# mstag · site de vendas das plaquinhas NFC

Site estático (HTML + CSS + JS puro, sem build). É só abrir o `index.html` ou publicar a pasta em qualquer hospedagem estática (GitHub Pages, Netlify, Vercel, Hostinger).

## O que tem no site

- **Demonstração interativa no topo**: o celular encosta na plaquinha e a tela abre Google, Instagram, WhatsApp, cardápio, Wi-Fi ou Pix.
- **Duas linhas de produto**: a **Clássica** (fotos reais das placas da mstag, com escolha de tamanho 10 × 10 / 10 × 15 em L e cor) e a **Tech** (plaquinhas desenhadas pelo próprio site).
- **Catálogo** com preço, parcelamento e botão de adicionar ao carrinho.
- **Personalizador** com prévia ao vivo (modelo, acabamento, nome do negócio e link).
- **Carrinho** salvo no navegador, que fecha o pedido pelo **WhatsApp** com a mensagem já montada (itens, detalhes, subtotal e nome do cliente).
- Seções de como funciona, comparação, para quem é, garantias, perguntas frequentes e CTA final.
- Responsivo, acessível pelo teclado e respeita "reduzir movimento".

## Preços e pedidos em quantidade

- Plaquinhas 10 × 10 cm: R$ 79,99. Plaquinhas 10 × 15 cm em L (Clássica 10 × 15 e display de mesa): R$ 89,99.
- O frete é sempre calculado à parte, pelo CEP, no WhatsApp.
- Kit (3 plaquinhas): R$ 189,00.
- Placa personalizada (arte do cliente): 10 × 10 R$ 89,99 · 10 × 15 R$ 99,99 · 20 × 30 R$ 139,99 no Pix (mesmos valores de catalogo.mstag.com.br).
- São duas regras diferentes, de propósito:
  - **Consulta por quantidade (empresas que compram para uso próprio):** a partir de 5 unidades no carrinho (cada kit conta como 3), o site esconde os preços e chama para o WhatsApp. Campo `COMERCIAL.consultaQuantidade`.
  - **Programa de revenda (com painel):** pedido mínimo de 6 unidades, em 3 faixas (6–14, 15–29, 30+), modelos e cores misturados. Campo `COMERCIAL.revenda`. Os valores das faixas são passados só pelo WhatsApp; para publicá-los (tabela + simulação de faturamento e margem bruta), acrescente `valor` em cada faixa e rode o gerador.

Todas as regras comerciais (prazo, pagamento, parcelas, quantidades, revenda) ficam em **`COMERCIAL`**, no `js/config.js`. Site, carrinho, páginas, dados estruturados e `llms.txt` leem dali.

## Onde editar

Tudo que muda com frequência está em **`js/config.js`**:

| O quê | Campo |
| --- | --- |
| Número do WhatsApp (DDI + DDD, só dígitos; hoje (41) 98469-9726) | `LOJA.whatsapp` e `LOJA.whatsappExibicao` |
| Empresa por trás da marca (Hinnovation) | `LOJA.empresa` |
| Instagram (hoje @mstagbr), e-mail | `LOJA.*` |
| Google Analytics 4 (ID `G-...`; vazio = desligado) | `LOJA.ga4` |
| Prazo, pagamento, parcelas, consulta por quantidade, revenda | `COMERCIAL` |
| Placa personalizada: tamanhos, preços e foto | `PERSONALIZADA` |
| Linha Clássica: tamanhos, preços, cores e fotos | `CLASSICA` |
| Cartão NFC Google (dupla face): preço, textos e fotos | `CARTAO_GOOGLE` |
| Linha Tech: produtos, preços, selos e medidas | `PRODUTOS` |

### Adicionar uma cor ou tamanho na Linha Clássica

1. Salve a arte em `assets/placas/` (de preferência `.webp`, 800 px de largura).
2. Registre a imagem em `CLASSICA.imagens[tamanho][cor]` e, se a cor for nova, inclua em `CLASSICA.cores` (as duas cores da bolinha ficam em `amostra`).

As artes usam os marcadores "logo oficial Google" e "QR dinâmico". O site coloca o logo e um QR ilustrativo por cima deles (posições em `.pc__logo` e `.pc__qr` no CSS). Se o layout da arte mudar, ajuste essas porcentagens.

Textos das seções ficam no `index.html`, e as cores e fontes no topo do `css/styles.css` (variáveis `--cobalt`, `--ink`, etc.).

> Confira os preços antes de publicar: alguns ainda são valores de exemplo.

## SEO e busca por IA

O site já sai preparado para aparecer em buscas como "plaquinha NFC", "plaquinha de avaliação Google" e "placa NFC Instagram", e para ser citado por assistentes de IA (ChatGPT, Gemini, Perplexity, Claude).

- Título, descrição, canonical e imagem de compartilhamento (`assets/og-image.jpg`) no `<head>`.
- Dados estruturados (JSON-LD) com a empresa, os produtos com preço e as perguntas frequentes.
- Bloco "Guia rápido" com explicação e tabela de preços em texto, que buscadores e IAs leem sem precisar rodar JavaScript.
- `robots.txt` (libera buscadores e robôs de IA), `sitemap.xml` e `llms.txt` (resumo da loja para IAs).

### Frete e devolução nos dados estruturados

Os dados estruturados **não** informam frete máximo nem política de devolução, porque esses valores não aparecem no site e não foram confirmados. Os números antigos ficam guardados em `ENVIO_PENDENTE` só como referência. Para voltar a publicá-los, primeiro mostre as mesmas condições numa página (ex.: `/atendimento/`) e só depois inclua no gerador.

A disponibilidade das ofertas é `MadeToOrder` (produzido depois do pedido), coerente com o prazo de produção exibido.

### lastmod real

O `sitemap.xml` usa a data da última mudança real de cada página, guardada em `tools/lastmod.json` (o gerador compara o conteúdo; se nada mudou, a data fica). Faça commit desse arquivo junto com as páginas.

### Medição (Google Analytics 4 ou Tag Manager)

Os eventos já estão no `js/main.js`: `view_item` (página de produto), `add_to_cart`, `begin_checkout` (finalizar no WhatsApp), `generate_lead` (revenda e consulta por quantidade) e `contact` (outros botões de WhatsApp). Nenhum evento leva nome, CEP, telefone, link ou nome do negócio. A origem da visita (UTM e site de origem) é guardada só durante a sessão e vai junto nos eventos.

- **GA4 direto:** coloque o ID em `LOJA.ga4`. O site carrega o gtag e envia os eventos.
- **Google Tag Manager:** deixe `LOJA.ga4` vazio, instale o contêiner do GTM no `<head>` do `index.html` (e rode o gerador, que copia o cabeçalho) e crie gatilhos de evento personalizado com os nomes acima. Use só um dos dois caminhos, para não contar em dobro.
- Outros scripts podem chamar `window.mstagMedir(nome, parametros)`.

A verificação do Search Console é feita por DNS (registro TXT `google-site-verification`), então não há nada no código para preservar; o Bing pode importar a propriedade do Search Console.

### Páginas de busca

Além da página principal, o site tem páginas focadas em cada busca importante. Todas usam o mesmo topo, rodapé e carrinho:

| Endereço | Busca principal |
| --- | --- |
| `/plaquinha-avaliacao-google/` | plaquinha / placa de avaliação Google |
| `/plaquinha-nfc/` | plaquinha NFC, placa NFC, o que é NFC |
| `/plaquinha-nfc-instagram/` | plaquinha NFC Instagram |
| `/cartao-nfc-avaliacao-google/` | cartão NFC avaliação Google |
| `/cardapio-digital-nfc/` | cardápio digital NFC / QR code na mesa |
| `/revenda-plaquinha-nfc/` | revenda de plaquinha NFC (programa de revendedores, sem loja) |

O conteúdo delas fica em **`tools/paginas.mjs`** (textos, perguntas, produtos exibidos e arte do topo). Não edite os `index.html` das pastas: eles são gerados. Para criar uma página nova, copie um bloco em `tools/paginas.mjs`, troque o `slug` e o texto e rode o gerador.

Cada página tem uma imagem de compartilhamento própria em `assets/og/`. Se mudar o título de uma página, gere de novo com `node tools/og.mjs` (precisa do Playwright; as instruções estão no topo do arquivo).

As plaquinhas da Linha Tech e o Kit não têm foto (são desenhadas pelo site), mas o Google exige uma imagem em todo produto dos dados estruturados. Por isso as fotos deles ficam em `assets/produtos/<id>.webp`, geradas a partir do próprio catálogo com `node tools/produtos.mjs` (também usa o Playwright). Rode de novo se mudar o visual de uma plaquinha ou criar um produto novo na Linha Tech, e depois rode o `node tools/seo.mjs`.

**Sempre que mudar preços, produtos, perguntas ou páginas**, rode:

```bash
node tools/seo.mjs
```

Ele regenera as páginas de busca, os dados estruturados, as tabelas de preços, os links dos guias no rodapé, o `sitemap.xml`, o `robots.txt` e o `llms.txt` a partir do `js/config.js`, do FAQ do `index.html` e de `tools/paginas.mjs`.

**Domínio:** o SEO usa `https://mstag.com.br`. Se o endereço for outro, troque em `LOJA.site` (`js/config.js`) e nas tags `canonical`, `og:url`, `og:image`, `twitter:image` e `llms.txt` do `<head>` do `index.html`, e rode o gerador.

## Publicar na Hostinger

Envie para a pasta `public_html` **somente** estes itens:

```
.htaccess   404.html   index.html   favicon.ico   site.webmanifest
robots.txt   sitemap.xml   llms.txt
css/   js/   assets/
plaquinha-avaliacao-google/   plaquinha-nfc/   plaquinha-nfc-instagram/
cartao-nfc-avaliacao-google/   cardapio-digital-nfc/   revenda-plaquinha-nfc/
produtos/   sobre/   atendimento/
```

Não envie `tools/`, `README.md` nem `.git` (o `.htaccess` bloqueia esses caminhos caso sejam enviados sem querer).

Pelo Gerenciador de Arquivos: compacte os itens acima num `.zip`, envie para o `public_html` e use **Extrair**. No Windows, selecione os itens, clique com o botão direito e use **Compactar para arquivo ZIP** (ou "Enviar para > Pasta compactada"). Esse método inclui as pastas no `.zip`; um `.zip` sem as pastas pode fazer as imagens de `assets/` não aparecerem.

Depois de extrair, confira: as pastas (`assets`, `assets/logo`, `assets/placas`...) precisam ter permissão **755** e os arquivos **644**. Um teste rápido é abrir `https://mstag.com.br/assets/logo/mstag-preto-azul.png` no navegador: a logo tem que aparecer. O `.htaccess` começa com ponto e fica oculto no Windows e no Mac; confira se ele foi junto (no Gerenciador de Arquivos da Hostinger ele aparece normalmente).

O que o `.htaccess` faz:

- `http://` e `www.` redirecionam para `https://mstag.com.br` (ative o SSL grátis no painel antes).
- `/index.html` redireciona para `/`, e `/plaquinha-nfc` ganha a barra final: um endereço só por página para o Google.
- Página 404 própria (`404.html`, gerada pelo `node tools/seo.mjs`).
- Compressão e cache: HTML sempre atualizado, CSS e JS por 1 hora (os preços ficam no `js/config.js`), imagens por 30 dias.
- Bloqueia listagem de pastas, arquivos ocultos, `tools/` e `README.md`, e envia cabeçalhos básicos de segurança.
- A linha do HSTS vem comentada: ative só depois de confirmar que o HTTPS funciona em todas as páginas.

## Estrutura

```
index.html        páginas e textos
css/styles.css    visual
js/config.js      dados da loja e produtos
js/main.js        demo, carrinho, personalizador
assets/logo/       logos (preto, preto+azul, azul, branco+azul, branco) e favicon
tools/seo.mjs     gerador de SEO e das páginas de busca (node tools/seo.mjs)
tools/paginas.mjs conteúdo das páginas de busca
tools/og.mjs      imagens de compartilhamento das páginas (opcional)
tools/produtos.mjs fotos da Linha Tech e do Kit para os dados estruturados
<slug>/index.html páginas de busca geradas
assets/og/        imagens de compartilhamento
assets/produtos/  fotos geradas da Linha Tech e do Kit
.htaccess         configuração do servidor (Hostinger)
404.html          página "não encontrada" (gerada)
robots.txt  sitemap.xml  llms.txt
assets/placas/    fotos da Linha Clássica
assets/cartao/    fotos do Cartão NFC Google
```
