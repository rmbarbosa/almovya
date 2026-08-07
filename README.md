# Almovya

Site institucional da **almovya.com** — planeamento privado de viagens e brokering.

Página única (SPA estática), sem build e sem dependências. Abre com duplo clique no
`index.html` ou serve-se com qualquer servidor de ficheiros.

```
website/
├── index.html
├── CREDITS.md              # origem das fotografias
└── assets/
    ├── css/styles.css
    ├── js/i18n.js          # dicionário PT / EN
    ├── js/app.js           # rail, leitura de instrumento, formulário
    └── img/                # fotografias em 1200 e 2400 px + favicon
```

## Ver localmente

```bash
cd website && python3 -m http.server 8000
# http://localhost:8000
```

## Direcção de desenho

**Carta de navegação.** A página é um percurso a ser traçado, e atravessa três registos
de cor: noite (herói e princípio) → dia mineral (o que fazemos, como trabalhamos) →
noite (excerto e contacto).

- **Paleta** — petróleo abissal `#07141a`, casco `#0e1f27`, verdete `#6fae9a`
  (cobre oxidado, deliberadamente em vez do dourado habitual do sector),
  calcário `#e3e4df`, sal `#f0eee8`.
- **Tipografia** — Instrument Serif (títulos), Archivo (texto), IBM Plex Mono
  (coordenadas, horas e etiquetas — registo de instrumento, não decoração).
- **Assinatura** — a linha de rumo: traça-se sobre o Atlântico no herói, com pontos
  que revelam coordenada e facto, e desce depois pela página como espinha do rail.
- **Estrutura** — o processo é marcado em contagem decrescente real (T–90 … T–0),
  não em `01 / 02 / 03`. A ordem transporta informação verdadeira.

## Duas línguas

Português e inglês, com comutador no cabeçalho. O conteúdo português está escrito no
HTML, por isso a página continua legível se o JavaScript falhar. A escolha fica
guardada em `localStorage`; à primeira visita segue a língua do navegador.

Todo o texto traduzível usa `data-i18n="chave"`, com as chaves definidas em
`assets/js/i18n.js`. Para acrescentar texto novo: põe-se o atributo no HTML e a chave
nos **dois** dicionários.

## Antes de publicar

1. **Formulário de contacto** — está a simular o envio. Ligar o `submit` em
   `assets/js/app.js` (procurar «Sem backend ligado») a um endpoint real.
2. **Dados de contacto** — morada, telefone, email e RNAVT no `index.html` e no
   bloco JSON-LD são de exemplo. Substituir pelos verdadeiros.
3. **Fotografias** — são de banco de imagens (ver `website/CREDITS.md`). Substituir
   por fotografia própria assim que exista.
4. **Privacidade e Termos** — as ligações do rodapé apontam para `#`.
