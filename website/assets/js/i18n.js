/* Almovya — dicionário PT / EN.
   Chaves iguais nos dois idiomas. `_wp` alimenta a leitura de instrumento
   do herói; `_err` as mensagens do formulário; `_meta` o título e a descrição. */

window.ALMOVYA_I18N = {

  /* ── Português ──────────────────────────────────────── */
  pt: {
    _meta: {
      title: "Almovya — Planeamento privado de viagens e brokering",
      desc: "A Almovya desenha cada viagem de raiz e negoceia o que ela exige: aeronave, embarcação, residência, mesa, acesso. Sem catálogo, sem pacotes."
    },
    _wp: [
      { coord: "38°43′N 9°08′W", place: "Cascais",   note: "06:40 · descolagem. Tripulação briefada às 05:15." },
      { coord: "43°33′N 7°01′E", place: "Antibes",   note: "09:15 · aterragem. Transfer em pista, oito minutos até ao cais." },
      { coord: "43°32′N 7°07′E", place: "Golfe-Juan", note: "11:00 · embarque. Quarenta e sete metros, nove de tripulação." },
      { coord: "43°42′N 7°16′E", place: "Cap-Ferrat", note: "20:30 · fundeadouro. Mesa em terra às 21:45." }
    ],
    _err: {
      name:    "Escreva o seu nome.",
      email:   "Escreva um email válido — é por aí que respondemos.",
      message: "Diga-nos em duas linhas o que tem em mente.",
      consent: "Precisamos desta autorização para lhe responder.",
      sending: "A enviar…",
      sent:    "Pedido enviado. Respondemos em 24 horas úteis.",
      fix:     "Falta preencher alguns campos."
    },
    _aria: { menuOpen: "Abrir menu", menuClose: "Fechar menu" },

    "skip": "Saltar para o conteúdo",

    "nav.services": "O que fazemos",
    "nav.process":  "Como trabalhamos",
    "nav.excerpt":  "Excerto",
    "nav.contact":  "Contacto",

    "cta.talk":  "Falar connosco",
    "cta.start": "Começar uma conversa",
    "cta.how":   "Ver como trabalhamos",

    "rail.route":     "Percurso",
    "rail.principle": "Princípio",
    "rail.services":  "Funções",
    "rail.process":   "Método",
    "rail.excerpt":   "Excerto",
    "rail.contact":   "Contacto",

    "hero.eyebrow": "Planeamento privado e brokering · Lisboa",
    "hero.title1":  "Não vendemos destinos.",
    "hero.title2":  "Traçamos ",
    "hero.title3":  "o percurso",
    "hero.lede":    "A Almovya desenha cada viagem de raiz. Sem catálogo, sem pacotes — o plano que faz sentido para si, e a negociação de tudo o que ele exige: aeronave, embarcação, residência, mesa, acesso.",

    "readout.label": "Percurso 0417 · Atlântico–Mediterrâneo",

    "man.eyebrow": "O nosso princípio",
    "man.claim":   "Um pacote é uma decisão que outra pessoa já tomou por si.",
    "man.body1":   "Trabalhamos ao contrário. Começamos pela conversa, não pelo destino — quanto tempo tem, com quem viaja, o que não está disponível para negociar.",
    "man.body2":   "O percurso aparece depois. E só depois vamos ao mercado buscar aquilo que ele exige, ao preço que ele deve custar.",
    "man.f1t": "Um interlocutor",
    "man.f1b": "A mesma pessoa do primeiro telefonema ao regresso.",
    "man.f2t": "Comissões à vista",
    "man.f2b": "Mostramos o que o operador cobra e o que cobramos nós.",
    "man.f3t": "Linha aberta 24h",
    "man.f3b": "Enquanto estiver em viagem, alguém atende sempre.",

    "svc.eyebrow": "O que fazemos",
    "svc.title":   "Três funções, uma equipa.",
    "svc.lede":    "Pode pedir-nos as três ou só uma. A maioria dos clientes começa por uma e acaba por nos passar o resto.",
    "svc.1name":  "Planeamento",
    "svc.1claim": "Desenhamos o itinerário.",
    "svc.1a": "Leitura do que quer — e do que não quer",
    "svc.1b": "Roteiro dia a dia, com alternativas para mau tempo",
    "svc.1c": "Orçamento aberto, revisto a cada decisão",
    "svc.2name":  "Brokering",
    "svc.2claim": "Negociamos em seu nome.",
    "svc.2a": "Aviação privada e helicóptero",
    "svc.2b": "Iates e veleiros com tripulação",
    "svc.2c": "Residências, villas e chalets",
    "svc.2d": "Contratos, seguros e verificação do operador",
    "svc.3name":  "Acesso",
    "svc.3claim": "Abrimos as portas certas.",
    "svc.3a": "Mesas sem disponibilidade pública",
    "svc.3b": "Visitas fora de horas e colecções privadas",
    "svc.3c": "Guias, curadores e especialistas",
    "svc.3d": "Segurança e discrição em terra",

    "proc.eyebrow": "Como trabalhamos",
    "proc.title":   "Do primeiro telefonema à descolagem.",
    "proc.lede":    "Contamos os dias a partir da partida. Estes são os prazos típicos — encurtamo-los quando é preciso.",
    "proc.1t": "A conversa",
    "proc.1b": "Sessenta a noventa minutos, sem compromisso e sem custo. Percebemos o que quer, o que não quer, e com que orçamento trabalhamos.",
    "proc.2t": "O traçado",
    "proc.2b": "Recebe dois ou três percursos alternativos, com custos reais e o raciocínio por trás de cada um. Escolhe, corta, muda.",
    "proc.3t": "A negociação",
    "proc.3b": "Vamos ao mercado. Operadores verificados, contratos revistos, seguros confirmados por escrito antes de qualquer pagamento.",
    "proc.4t": "O dossier",
    "proc.4b": "Horas, moradas, contactos e planos B num só documento. Toda a gente em terra já foi avisada de que chega.",
    "proc.5t": "Em viagem",
    "proc.5b": "Linha directa, 24 horas. Se algo mudar, mudamos o plano consigo — de preferência antes de dar por isso.",

    "exc.eyebrow": "Excerto · Percurso 0417",
    "exc.title":   "Como se lê um plano nosso.",
    "exc.lede":    "Um extracto verdadeiro de um dossier, com nomes e datas retirados. É este o nível de detalhe que recebe.",
    "exc.1": "Descolagem. Tripulação briefada às 05:15; catering confirmado na véspera.",
    "exc.2": "Aterragem. Transfer em pista; oito minutos até ao cais.",
    "exc.3": "Embarque. Quarenta e sete metros, nove de tripulação. Chef informado das duas restrições alimentares.",
    "exc.4": "Fundeadouro para a noite. Mesa em terra às 21:45; tender às 21:20.",
    "exc.foot": "O dossier tem catorze páginas. Esta é a primeira.",

    "dis.eyebrow": "Discrição",
    "dis.text":    "Acordo de confidencialidade por defeito. Não publicamos clientes, nem fotografias de viagens que planeámos. Os seus dados são tratados em Portugal, ao abrigo do RGPD.",

    "con.eyebrow": "Falar connosco",
    "con.title":   "Diga-nos o que tem em mente.",
    "con.lede":    "Respondemos em 24 horas úteis. A primeira conversa não tem custo nem compromisso — e não fica com nada marcado.",
    "con.dt.addr":  "Escritório",
    "con.dt.phone": "Telefone",
    "con.dt.mail":  "Email",
    "con.dt.hours": "Horário",
    "con.hours":    "Segunda a sexta, 09:00–19:00 (WEST)",

    "form.name":     "Nome",
    "form.email":    "Email",
    "form.phone":    "Telefone",
    "form.optional": "(opcional)",
    "form.when":     "Quando pensa viajar",
    "form.when.1":   "Nos próximos 3 meses",
    "form.when.2":   "Dentro de 3 a 6 meses",
    "form.when.3":   "Dentro de 6 a 12 meses",
    "form.when.4":   "Ainda a decidir",
    "form.msg":      "O que tem em mente",
    "form.hint":     "Quantas pessoas, que altura do ano, o que já está decidido. Duas linhas chegam para começarmos.",
    "form.consent":  "Autorizo a Almovya a contactar-me sobre este pedido.",
    "form.send":     "Enviar pedido",

    "foot.tag":     "Planeamento privado de viagens e brokering · Lisboa",
    "foot.legal":   "© 2026 Almovya. RNAVT 0000.",
    "foot.privacy": "Privacidade",
    "foot.terms":   "Termos"
  },

  /* ── English ────────────────────────────────────────── */
  en: {
    _meta: {
      title: "Almovya — Private travel planning and brokering",
      desc: "Almovya designs every journey from scratch and negotiates what it takes: aircraft, vessel, residence, table, access. No catalogue, no packages."
    },
    _wp: [
      { coord: "38°43′N 9°08′W", place: "Cascais",   note: "06:40 · wheels-up. Crew briefed at 05:15." },
      { coord: "43°33′N 7°01′E", place: "Antibes",   note: "09:15 · landing. Transfer on the apron, eight minutes to the quay." },
      { coord: "43°32′N 7°07′E", place: "Golfe-Juan", note: "11:00 · boarding. Forty-seven metres, nine crew." },
      { coord: "43°42′N 7°16′E", place: "Cap-Ferrat", note: "20:30 · at anchor. Table ashore at 21:45." }
    ],
    _err: {
      name:    "Please enter your name.",
      email:   "Enter a valid email — that's where we reply.",
      message: "Tell us in two lines what you have in mind.",
      consent: "We need this permission to reply to you.",
      sending: "Sending…",
      sent:    "Request sent. We reply within one business day.",
      fix:     "A few fields still need filling in."
    },
    _aria: { menuOpen: "Open menu", menuClose: "Close menu" },

    "skip": "Skip to content",

    "nav.services": "What we do",
    "nav.process":  "How we work",
    "nav.excerpt":  "Excerpt",
    "nav.contact":  "Contact",

    "cta.talk":  "Talk to us",
    "cta.start": "Start a conversation",
    "cta.how":   "See how we work",

    "rail.route":     "Route",
    "rail.principle": "Principle",
    "rail.services":  "Roles",
    "rail.process":   "Method",
    "rail.excerpt":   "Excerpt",
    "rail.contact":   "Contact",

    "hero.eyebrow": "Private travel planning and brokering · Lisbon",
    "hero.title1":  "We don't sell destinations.",
    "hero.title2":  "We plot ",
    "hero.title3":  "the course",
    "hero.lede":    "Almovya designs each journey from scratch. No catalogue, no packages — the plan that makes sense for you, and the negotiation of everything it requires: aircraft, vessel, residence, table, access.",

    "readout.label": "Route 0417 · Atlantic–Mediterranean",

    "man.eyebrow": "Our principle",
    "man.claim":   "A package is a decision somebody else has already made for you.",
    "man.body1":   "We work backwards. We start with the conversation, not the destination — how long you have, who travels with you, what isn't up for negotiation.",
    "man.body2":   "The route comes after. And only then do we go to market for what it requires, at what it ought to cost.",
    "man.f1t": "One point of contact",
    "man.f1b": "The same person from the first call to your return.",
    "man.f2t": "Commissions in plain sight",
    "man.f2b": "We show you what the operator charges and what we charge.",
    "man.f3t": "Open line, 24 hours",
    "man.f3b": "While you're travelling, someone always picks up.",

    "svc.eyebrow": "What we do",
    "svc.title":   "Three roles, one team.",
    "svc.lede":    "Ask us for all three or just one. Most clients start with one and end up handing us the rest.",
    "svc.1name":  "Planning",
    "svc.1claim": "We design the itinerary.",
    "svc.1a": "A reading of what you want — and what you don't",
    "svc.1b": "Day-by-day routing, with alternatives for bad weather",
    "svc.1c": "An open budget, revised at every decision",
    "svc.2name":  "Brokering",
    "svc.2claim": "We negotiate on your behalf.",
    "svc.2a": "Private aviation and helicopter",
    "svc.2b": "Crewed yachts and sailing vessels",
    "svc.2c": "Residences, villas and chalets",
    "svc.2d": "Contracts, insurance and operator vetting",
    "svc.3name":  "Access",
    "svc.3claim": "We open the right doors.",
    "svc.3a": "Tables with no public availability",
    "svc.3b": "After-hours visits and private collections",
    "svc.3c": "Guides, curators and specialists",
    "svc.3d": "Security and discretion on the ground",

    "proc.eyebrow": "How we work",
    "proc.title":   "From the first call to wheels-up.",
    "proc.lede":    "We count the days back from departure. These are the usual timings — we compress them when we have to.",
    "proc.1t": "The conversation",
    "proc.1b": "Sixty to ninety minutes, no commitment and no charge. We work out what you want, what you don't, and what budget we're working to.",
    "proc.2t": "The plot",
    "proc.2b": "You get two or three alternative routes, with real costs and the reasoning behind each one. You choose, cut, change.",
    "proc.3t": "The negotiation",
    "proc.3b": "We go to market. Vetted operators, contracts reviewed, insurance confirmed in writing before any payment.",
    "proc.4t": "The dossier",
    "proc.4b": "Times, addresses, contacts and fallbacks in a single document. Everyone on the ground already knows you're coming.",
    "proc.5t": "In transit",
    "proc.5b": "A direct line, 24 hours. If something changes, we change the plan with you — ideally before you notice.",

    "exc.eyebrow": "Excerpt · Route 0417",
    "exc.title":   "What one of our plans reads like.",
    "exc.lede":    "A genuine extract from a dossier, with names and dates removed. This is the level of detail you receive.",
    "exc.1": "Wheels-up. Crew briefed at 05:15; catering confirmed the day before.",
    "exc.2": "Landing. Transfer on the apron; eight minutes to the quay.",
    "exc.3": "Boarding. Forty-seven metres, nine crew. Chef briefed on both dietary restrictions.",
    "exc.4": "At anchor for the night. Table ashore at 21:45; tender at 21:20.",
    "exc.foot": "The dossier runs to fourteen pages. This is the first.",

    "dis.eyebrow": "Discretion",
    "dis.text":    "A confidentiality agreement by default. We don't publish clients, or photographs of journeys we planned. Your data is handled in Portugal, under the GDPR.",

    "con.eyebrow": "Talk to us",
    "con.title":   "Tell us what you have in mind.",
    "con.lede":    "We reply within one business day. The first conversation costs nothing and commits you to nothing — and books nothing.",
    "con.dt.addr":  "Office",
    "con.dt.phone": "Telephone",
    "con.dt.mail":  "Email",
    "con.dt.hours": "Hours",
    "con.hours":    "Monday to Friday, 09:00–19:00 (WEST)",

    "form.name":     "Name",
    "form.email":    "Email",
    "form.phone":    "Telephone",
    "form.optional": "(optional)",
    "form.when":     "When are you thinking of travelling",
    "form.when.1":   "Within the next 3 months",
    "form.when.2":   "In 3 to 6 months",
    "form.when.3":   "In 6 to 12 months",
    "form.when.4":   "Still deciding",
    "form.msg":      "What you have in mind",
    "form.hint":     "How many people, what time of year, what's already decided. Two lines are enough to start.",
    "form.consent":  "I allow Almovya to contact me about this request.",
    "form.send":     "Send request",

    "foot.tag":     "Private travel planning and brokering · Lisbon",
    "foot.legal":   "© 2026 Almovya. RNAVT 0000.",
    "foot.privacy": "Privacy",
    "foot.terms":   "Terms"
  }
};
