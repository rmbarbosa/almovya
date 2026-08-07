# Almovya

Site institucional da **almovya.com** — planeamento privado de viagens e brokering.

Página única (SPA estática), sem build e sem dependências. Abre com duplo clique no
`index.html` ou serve-se com qualquer servidor de ficheiros. Publica-se sozinho em
almovya.com a cada push para `main`, via `.github/workflows/deploy-pages.yml`.

```
website/
├── index.html
├── CREDITS.md              # origem das fotografias
└── assets/
    ├── css/styles.css
    ├── js/i18n.js          # dicionário PT / EN
    ├── js/app.js           # herói, rail, formulário
    └── img/                # fotografias em 1200 e 2400 px + favicon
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
  decoração).
- **Wordmark** — só o nome, em maiúsculas com muito espaçamento. Sem brasão: houve
  um glifo de círculo com linha e pontos, e era o mesmo gráfico que o herói tinha,
  em miniatura. Saiu com ele.
- **Assinatura** — o percurso *mostrado*: quatro planos no herói que mudam em
  sequência, com a coordenada, a hora e o facto a acompanhar cada um. Era antes uma
  linha de rumo desenhada em SVG; a fotografia diz o mesmo com mais classe.
- **Estrutura** — o processo é marcado em contagem decrescente real (T–90 … T–0),
  não em `01 / 02 / 03`. A ordem transporta informação verdadeira.

## Duas línguas

Português por omissão, inglês no comutador do cabeçalho. O conteúdo português está
escrito no HTML, por isso a página continua legível se o JavaScript falhar. A escolha
do visitante fica guardada em `localStorage`.

Todo o texto traduzível usa `data-i18n="chave"`, com as chaves definidas em
`assets/js/i18n.js`. Para acrescentar texto novo: põe-se o atributo no HTML e a chave
nos **dois** dicionários. Convém confirmar que nenhuma ficou por traduzir:

```js
// na consola do browser
const {pt,en} = window.ALMOVYA_I18N, u = [...document.querySelectorAll('[data-i18n]')].map(e=>e.dataset.i18n);
console.log(u.filter(k=>!pt[k]), u.filter(k=>!en[k]));   // deve dar [] []
```

## Formulário de contacto

Os pedidos são entregues pelo [FormSubmit](https://formsubmit.co) para
**rmbsps2@gmail.com**. O endpoint está em `FORM_ENDPOINT`, no topo da secção do
formulário em `assets/js/app.js`.

Há um honeypot (`_honey`) escondido fora do ecrã: se vier preenchido, o FormSubmit
descarta o envio em silêncio.

**Por fazer:** depois de activar a conta, o FormSubmit dá um alias anónimo
(`https://formsubmit.co/ajax/<código>`). Trocar o endereço por esse código, para o
email deixar de estar visível no código-fonte e não ser apanhado por robôs.

## Antes de publicar

1. **Política de privacidade** — as ligações do rodapé apontam para `#`. Como os
   dados do formulário passam pelo FormSubmit, o RGPD obriga a dizê-lo lá.
2. **RNAVT** — o rodapé diz `RNAVT 0000`. É obrigatório para agências de viagens em
   Portugal; substituir pelo número verdadeiro ou retirar a menção.
3. **`reservas@almovya.com`** — está publicado como email de contacto. O MX de
   almovya.com é o reencaminhamento da Namecheap; confirmar que esta caixa existe e
   chega a alguém.
4. **Fotografias** — são de banco de imagens (ver `website/CREDITS.md`).
