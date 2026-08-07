/* Gera website/en/index.html a partir de website/index.html e do dicionário
   inglês em assets/js/i18n.js.

   Porquê um gerador e não um segundo ficheiro escrito à mão: as duas versões
   divergem sempre. Assim, o português é a fonte única — mexe-se lá, corre-se
   isto, e o inglês acompanha. O workflow do GitHub Pages corre-o a cada
   publicação, por isso não é possível publicar as duas dessincronizadas.

   Uso:  node tools/build-en.mjs
*/

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { createContext, runInContext } from "node:vm";

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const ORIGEM = resolve(raiz, "website/index.html");
const DICIONARIO = resolve(raiz, "website/assets/js/i18n.js");
const DESTINO = resolve(raiz, "website/en/index.html");

/* O dicionário é um ficheiro de browser: avalia-se num contexto isolado,
   com um `window` vazio e mais nada ao alcance. */
const escopo = createContext({ window: {} });
runInContext(readFileSync(DICIONARIO, "utf8"), escopo, { filename: "i18n.js" });
const { pt, en } = escopo.window.ALMOVYA_I18N;

let html = readFileSync(ORIGEM, "utf8");

const escaparRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const escaparHtml = (s) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/* 1. Troca o texto de cada elemento marcado com data-i18n.
      Nenhum destes elementos tem filhos — está verificado abaixo —, por isso
      [^<]* é suficiente e não há risco de comer marcação. */
let trocados = 0;
for (const chave of Object.keys(en)) {
  if (chave.startsWith("_")) continue;
  const re = new RegExp(`(data-i18n="${escaparRegex(chave)}"[^>]*>)[^<]*`, "g");
  html = html.replace(re, (_m, abertura) => {
    trocados++;
    return abertura + escaparHtml(en[chave]);
  });
}

/* 2. Atributos que o leitor de ecrã e os motores de busca lêem: alt e
      aria-label. Ficariam em português se só se traduzisse o texto visível. */
const ATRIBUTOS = {
  "Ilhéu rochoso rodeado de mar azul profundo, visto de cima.":
    "A rocky islet ringed by deep blue sea, seen from above.",
  "Lago imóvel ao crepúsculo, com a montanha reflectida na água.":
    "A still lake at dusk, the mountain mirrored in the water.",
  "Aeronave privada iluminada em pista, à noite.":
    "A private aircraft lit on the apron at night.",
  "Mesa posta à luz de velas, com cristais e prata.":
    "A table laid by candlelight, with crystal and silver.",
  "Convés de teca de uma embarcação, com o mar aberto em frente.":
    "A vessel's teak deck, open sea ahead.",
  "Almovya, início": "Almovya, home",
  "Secções": "Sections",
  "Progresso da página": "Page progress",
  "Abrir menu": "Open menu",
  "Ponto anterior": "Previous point",
  "Ponto seguinte": "Next point",
};
for (const [ptTexto, enTexto] of Object.entries(ATRIBUTOS)) {
  html = html.split(`"${ptTexto}"`).join(`"${enTexto}"`);
}

/* 3. Cabeça do documento: língua, títulos, canónico e Open Graph. */
const substituicoes = [
  [/<html lang="pt">/, '<html lang="en">'],
  [/<title>[^<]*<\/title>/, `<title>${escaparHtml(en._meta.title)}</title>`],
  [
    /(<meta name="description" content=")[^"]*(">)/,
    `$1${escaparHtml(en._meta.desc)}$2`,
  ],
  [/(<meta property="og:locale" content=")[^"]*(">)/, "$1en_GB$2"],
  [/(<meta property="og:locale:alternate" content=")[^"]*(">)/, "$1pt_PT$2"],
  [
    /(<meta property="og:title" content=")[^"]*(">)/,
    `$1${escaparHtml(en._meta.title)}$2`,
  ],
  [
    /(<meta property="og:description" content=")[^"]*(">)/,
    "$1Every journey is unique. We plot your course.$2",
  ],
  [
    /(<meta property="og:url" content=")[^"]*(">)/,
    "$1https://almovya.com/en/$2",
  ],
  [
    /(<meta property="og:image:alt" content=")[^"]*(">)/,
    "$1A rocky islet ringed by deep blue Mediterranean sea.$2",
  ],
  [
    /<link rel="canonical" href="[^"]*">/,
    '<link rel="canonical" href="https://almovya.com/en/">',
  ],
  [/(<link rel="alternate" hreflang="x-default" href=")[^"]*(">)/, "$1https://almovya.com/$2"],
];
for (const [de, para] of substituicoes) html = html.replace(de, para);

/* 3. As páginas legais têm caminhos próprios em cada língua. */
html = html
  .replace('href="/privacidade/"', 'href="/en/privacy/"')
  .replace('href="/termos/"', 'href="/en/terms/"');

/* 4. O comutador de língua troca de lado. */
html = html.replace(
  /<a class="lang__btn is-on" href="\/" hreflang="pt-PT" lang="pt" aria-current="page">PT<\/a>/,
  '<a class="lang__btn" href="/" hreflang="pt-PT" lang="pt">PT</a>'
);
html = html.replace(
  /<a class="lang__btn" href="\/en\/" hreflang="en" lang="en">EN<\/a>/,
  '<a class="lang__btn is-on" href="/en/" hreflang="en" lang="en" aria-current="page">EN</a>'
);

/* 5. Dados estruturados na língua da página. */
const grafoEn = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "TravelAgency",
      "@id": "https://almovya.com/#organizacao",
      name: "Almovya",
      url: "https://almovya.com/en/",
      image: "https://almovya.com/assets/img/og-cover.jpg",
      description:
        "Bespoke private travel planning and brokering: flights, stays and hotels, vessels, residences, ground transfers and private events. Every journey designed from scratch.",
      slogan: "Every journey is unique. We plot your course.",
      email: "reservas@almovya.com",
      telephone: "+351227848579",
      priceRange: "$$$$",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Rua da Graça 195 (EN 222, km 6)",
        postalCode: "4430-839",
        addressLocality: "Avintes, Vila Nova de Gaia",
        addressRegion: "Porto",
        addressCountry: "PT",
      },
      geo: { "@type": "GeoCoordinates", latitude: 41.0895, longitude: -8.5507 },
      openingHoursSpecification: [
        { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday"], opens: "09:30", closes: "20:00" },
        { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "09:30", closes: "19:00" },
      ],
      areaServed: { "@type": "Place", name: "Worldwide" },
      knowsLanguage: ["pt-PT", "en"],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Services",
        itemListElement: [
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Bespoke travel planning", description: "An itinerary designed from scratch, day by day, with stays chosen one by one, alternatives always ready and an open budget." } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Aviation, vessel, hotel and residence brokering", description: "Negotiation on the client's behalf of private flights, yachts, hotels and suites, residences and ground transfers, with operator vetting, contract review and insurance confirmed in writing." } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Access, private events and on-the-ground concierge", description: "Tables with no public availability, private event planning, after-hours visits, guides and specialists, security and discretion." } },
        ],
      },
    },
    {
      "@type": "WebPage",
      "@id": "https://almovya.com/en/#page",
      url: "https://almovya.com/en/",
      name: en._meta.title,
      inLanguage: "en",
      isPartOf: { "@id": "https://almovya.com/en/#site" },
      about: { "@id": "https://almovya.com/#organizacao" },
      datePublished: "2026-08-07",
      dateModified: "2026-08-07",
      primaryImageOfPage: { "@type": "ImageObject", url: "https://almovya.com/assets/img/og-cover.jpg", width: 1200, height: 630 },
    },
    {
      "@type": "WebSite",
      "@id": "https://almovya.com/en/#site",
      url: "https://almovya.com/en/",
      name: "Almovya",
      inLanguage: "en",
      publisher: { "@id": "https://almovya.com/#organizacao" },
    },
    {
      "@type": "FAQPage",
      "@id": "https://almovya.com/en/#questions",
      inLanguage: "en",
      mainEntity: [1, 2, 3, 4, 5, 6].map((n) => ({
        "@type": "Question",
        name: en[`faq.q${n}`],
        acceptedAnswer: { "@type": "Answer", text: en[`faq.a${n}`] },
      })),
    },
  ],
};

html = html.replace(
  /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
  '<script type="application/ld+json">\n' +
    JSON.stringify(grafoEn, null, 2).replace(/</g, "\\u003c") +
    "\n</script>"
);

/* 6. Verificações antes de escrever — melhor falhar aqui do que publicar
      uma página meia traduzida. */
const problemas = [];
if (trocados < 100) problemas.push(`só ${trocados} elementos traduzidos (esperados 100+)`);
if (!html.includes('<html lang="en">')) problemas.push("lang do documento não ficou en");
if (html.includes("assets/") && !html.includes('"/assets/'))
  problemas.push("caminhos de assets não são absolutos");
for (const chave of ["hero.title1", "faq.q1", "con.title"]) {
  if (!html.includes(escaparHtml(en[chave])))
    problemas.push(`texto de ${chave} não aparece na saída`);
}
/* Nenhuma frase-âncora do português deve sobrar */
for (const chave of ["hero.lede", "man.claim", "faq.a2"]) {
  if (html.includes(escaparHtml(pt[chave])))
    problemas.push(`sobrou português em ${chave}`);
}
for (const caminhoPt of ['href="/privacidade/"', 'href="/termos/"']) {
  if (html.includes(caminhoPt))
    problemas.push(`ligação legal ainda aponta ao português: ${caminhoPt}`);
}
for (const ptTexto of Object.keys(ATRIBUTOS)) {
  if (html.includes(`"${ptTexto}"`))
    problemas.push(`atributo por traduzir: ${ptTexto.slice(0, 40)}`);
}
if (problemas.length) {
  console.error("build-en falhou:\n - " + problemas.join("\n - "));
  process.exit(1);
}

mkdirSync(dirname(DESTINO), { recursive: true });
writeFileSync(DESTINO, html, "utf8");
console.log(`website/en/index.html escrito — ${trocados} elementos traduzidos.`);
