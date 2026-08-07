# Almovya

Site institucional da **almovya.com** — planeamento privado de viagens e brokering.

Estático, sem dependências. Um passo de build só para gerar a versão inglesa. Abre com duplo clique no
`index.html` ou serve-se com qualquer servidor de ficheiros. Publica-se sozinho em
almovya.com a cada push para `main`, via `.github/workflows/deploy-pages.yml`.

```
website/
├── index.html              # português (fonte única)
├── en/index.html           # inglês (GERADO — não editar)
├── privacidade/  termos/   # páginas legais, escritas à mão
├── en/privacy/   en/terms/
├── robots.txt  sitemap.xml  llms.txt
├── CREDITS.md              # origem das fotografias
└── assets/
    ├── css/styles.css
    ├── fonts/              # woff2 alojados por nós + fonts.css
    ├── js/i18n.js          # dicionário PT / EN
    ├── js/app.js           # herói, rail, formulário
    └── img/                # jpg + webp em 1200 e 2400 px
tools/build-en.mjs          # gera a versão inglesa
```

## Ver localmente

```bash
cd website && python3 -m http.server 8000
# http://localhost:8000
```

Nota: o formulário **não funciona em localhost**. O FormSubmit recusa envios que não
venham de um servidor web com domínio próprio — em desenvolvimento aparece sempre a
mensagem de erro. Testa-se em almovya.com.

## Direcção de desenho

**Carta de navegação.** A página é um percurso, e atravessa três registos de cor:
noite (herói e princípio) → dia mineral (o que fazemos, como trabalhamos) → noite
(excerto e contacto).

- **Paleta** — petróleo abissal `#07141a`, casco `#0e1f27`, verdete `#6fae9a`
  (cobre oxidado, deliberadamente em vez do dourado habitual do sector),
  calcário `#e3e4df`, sal `#f0eee8`.
- **Tipografia** — Instrument Serif (títulos e wordmark), Archivo (texto),
  IBM Plex Mono (coordenadas, horas e etiquetas — registo de instrumento, não
  decoração). Os ficheiros estão em `assets/fonts/`, **alojados por nós**:
  carregá-los do Google Fonts transmitia o IP de cada visitante a um terceiro,
  o que em Portugal obrigaria a consentimento. Só os subconjuntos latin e
  latin-ext, só as variantes usadas — 412 KB no total.
- **Wordmark** — só o nome, em maiúsculas com muito espaçamento. Sem brasão: houve
  um glifo de círculo com linha e pontos, e era o mesmo gráfico que o herói tinha,
  em miniatura. Saiu com ele.
- **Assinatura** — o mar em movimento: um ciclo de 12 s em fundo, com o registo
  do percurso — coordenada, hora e facto — a correr por cima. Passou por uma
  linha de rumo em SVG e por uma sequência de quatro fotografias antes de
  chegar aqui.
- **Estrutura** — o processo é marcado em contagem decrescente real (T–90 … T–0),
  não em `01 / 02 / 03`. A ordem transporta informação verdadeira.

## O vídeo de fundo

A regra é **a página tem de estar bonita antes de o vídeo chegar**. O poster
está no HTML e é ele que conta para o LCP (124 ms em ensaio); o vídeo só começa
a descarregar depois do evento `load` e funde-se por cima quando puder tocar.

Não descarrega de todo se o visitante pediu movimento reduzido, activou
poupança de dados ou está em 2G — nesses casos fica o poster, que já é bonito.
Pausa quando o herói sai de vista ou o separador fica escondido.

| Ecrã | Ficheiro | Peso |
|---|---|---|
| ≥ 1001 px | `mar-1440.webm` / `.mp4` | 2,9 MB / 3,4 MB |
| ≤ 1000 px | `mar-960.webm` / `.mp4` | 950 KB / 1,2 MB |

As receitas de `ffmpeg` — incluindo como se faz o ciclo contínuo — estão em
`website/CREDITS.md`.

## Duas línguas, dois URLs

| Língua | URL | Ficheiro |
|---|---|---|
| Português | `https://almovya.com/` | `website/index.html` (escrito à mão) |
| Inglês | `https://almovya.com/en/` | `website/en/index.html` (**gerado**) |

O português é a fonte única. **Não editar `website/en/index.html`** — é
reescrito a cada publicação. Para mudar texto:

1. Editar `website/index.html` (o português fica visível no HTML).
2. Actualizar a chave correspondente nos **dois** dicionários de
   `assets/js/i18n.js`.
3. Correr `node tools/build-en.mjs`.

O gerador recusa-se a escrever se a tradução ficar incompleta — verifica que
traduziu 100+ elementos, que não sobrou português nas frases-âncora e que os
`alt` e `aria-label` também mudaram. O workflow corre-o antes de publicar, por
isso as duas versões não conseguem divergir.

Cada língua tem o seu URL porque é isso que o `hreflang` promete aos motores de
busca. Antes, o inglês era injectado por JavaScript sobre o mesmo endereço e era
invisível para o Google. O comutador do cabeçalho são **ligações**, não botões.

O JavaScript só traduz o que não existe no HTML: os waypoints do herói, as
mensagens do formulário e os rótulos ARIA. A língua é lida do atributo `lang`
do documento.

## Formulário de contacto

Os pedidos são entregues pelo [FormSubmit](https://formsubmit.co) para
**rmbsps2@gmail.com**. O endpoint está em `FORM_ENDPOINT`, no topo da secção do
formulário em `assets/js/app.js`.

Há um honeypot (`_honey`) escondido fora do ecrã: se vier preenchido, o FormSubmit
descarta o envio em silêncio.

**Por fazer:** depois de activar a conta, o FormSubmit dá um alias anónimo
(`https://formsubmit.co/ajax/<código>`). Trocar o endereço por esse código, para o
email deixar de estar visível no código-fonte e não ser apanhado por robôs.

## Páginas legais

| | Português | Inglês |
|---|---|---|
| Privacidade | `/privacidade/` | `/en/privacy/` |
| Termos | `/termos/` | `/en/terms/` |

**Estas quatro são escritas à mão**, ao contrário da página principal — o
`build-en.mjs` não lhes toca. Texto jurídico não se traduz por substituição de
chaves, e cada língua merece ser lida por quem a fala. Ao alterar uma, alterar
a par.

Os campos por preencher estão marcados com `<span class="todo">` e aparecem
realçados a laranja. **É de propósito**: um número de RNAVT inventado num site
comercial é pior do que um espaço em branco visível. Procurar por `class="todo"`
para os listar todos.

A política de privacidade descreve o que o site faz de facto — verificado, não
presumido: zero cookies, zero armazenamento local, zero carregamentos de
terceiros no carregamento da página. Se acrescentar analytics, um mapa embebido
ou um widget qualquer, **a política deixa de ser verdadeira** e passa a ser
precisa uma faixa de consentimento.

## SEO e visibilidade em IA

- `robots.txt` — permite explicitamente os rastreadores de IA (GPTBot,
  ClaudeBot, PerplexityBot, OAI-SearchBot, Google-Extended, Applebot).
- `sitemap.xml` — as duas páginas, declaradas como alternativas uma da outra.
  **O `<lastmod>` é manual**: actualizar quando o conteúdo mudar de facto. Datas
  novas a cada publicação são um sinal de frescura falso. O mesmo vale para o
  `dateModified` do nó `WebPage` no JSON-LD (em `index.html` e no gerador).
- `llms.txt` — resumo legível por máquinas, com pares pergunta-resposta que
  espelham como as pessoas perguntam a um assistente. Rever trimestralmente.
- **Dados estruturados** — `@graph` com `TravelAgency` (morada, coordenadas,
  horário, catálogo dos três serviços), `WebSite` e `FAQPage`. Validar em
  [search.google.com/test/rich-results](https://search.google.com/test/rich-results).
- **Imagens** — cada uma serve WebP via `<picture>`, com o JPEG como recurso de
  reserva. Ao acrescentar imagens, gerar as duas versões:
  `convert x.jpg -strip -quality 80 -define webp:method=6 x.webp`.
  O `<picture>` tem `display: contents` para não entrar no layout.
- **A secção de perguntas alimenta o `FAQPage`.** Se editar uma resposta no HTML,
  editar também a cópia no JSON-LD e no dicionário — são três sítios. O schema
  tem de corresponder ao texto visível, sob pena de penalização.

Por fazer, quando houver informação para isso:

- **Registar em [Bing Webmaster Tools](https://www.bing.com/webmasters)** — o
  ChatGPT e o Copilot usam o índice do Bing, por isso alimenta a visibilidade em IA
  directamente. E na Google Search Console.
- **`sameAs` no schema** — LinkedIn, Instagram e afins, quando existirem. Ajuda os
  motores a reconhecer a entidade.
- **Um número na resposta sobre preços.** A resposta «Como cobram?» descreve a
  estrutura mas não avança valores. Um valor concreto — nem que seja «a partir
  de» — converte melhor e é muito mais citado por assistentes de IA.
- **Autor com nome** nos conteúdos que vierem a existir. Conteúdo anónimo é
  penalizado na selecção de citações.

## Antes de publicar

1. **Preencher os `class="todo"`** — denominação social, morada da sede, NIF,
   RNAVT, entidade RAL e prazo de conservação. São seis campos, repetidos nas
   quatro páginas legais e no rodapé. Alguns são obrigatórios por lei.
2. **Revisão jurídica** — os textos de privacidade e termos são um ponto de
   partida sério, não um parecer. O enquadramento da intermediação de viagens em
   Portugal (Decreto-Lei n.º 17/2018) merece olhos de advogado.
3. **`reservas@almovya.com`** — está publicado como email de contacto. O MX de
   almovya.com é o reencaminhamento da Namecheap; confirmar que esta caixa existe e
   chega a alguém.
4. **Alias do FormSubmit** — trocar o endereço em `FORM_ENDPOINT` pelo código
   anónimo, para o Gmail sair do código-fonte.
5. **Fotografias** — são de banco de imagens (ver `website/CREDITS.md`).
