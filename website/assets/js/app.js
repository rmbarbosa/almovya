/* Almovya — comportamento da página.
   Sem dependências. Tudo degrada com elegância se o JS falhar:
   o conteúdo em português já está no HTML e o primeiro plano do herói
   está marcado como visível. */

(function () {
  "use strict";

  var DICT = window.ALMOVYA_I18N;
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $  = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  var lang = "pt";

  /* ── Herói: a sequência de planos e a leitura ───────── */
  var dotsWrap = $("#heroDots");
  var wpCoord  = $("#wpCoord");
  var wpPlace  = $("#wpPlace");
  var wpNote   = $("#wpNote");
  var wpIndex  = 0;
  var wpHold   = 0;

  function waypoints() { return DICT[lang]._wp; }

  function buildDots() {
    if (!dotsWrap || dotsWrap.children.length) return;
    waypoints().forEach(function (_, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "readout__dot";
      b.setAttribute("data-dot", i);
      dotsWrap.appendChild(b);
    });
    dotsWrap.addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest(".readout__dot") : null;
      if (!b) return;
      holdCycle();
      paintWaypoint(parseInt(b.getAttribute("data-dot"), 10));
    });
  }

  function labelDots() {
    if (!dotsWrap) return;
    var list = waypoints();
    $$(".readout__dot", dotsWrap).forEach(function (d, i) {
      if (list[i]) d.setAttribute("aria-label", list[i].place);
    });
  }

  function paintWaypoint(i) {
    var list = waypoints();
    if (!list || !list[i]) return;
    wpIndex = i;

    if (wpCoord) wpCoord.textContent = list[i].coord;
    if (wpPlace) wpPlace.textContent = list[i].place;
    if (wpNote)  wpNote.textContent  = list[i].note;

    if (dotsWrap) $$(".readout__dot", dotsWrap).forEach(function (d, k) {
      d.classList.toggle("is-on", k === i);
      if (k === i) d.setAttribute("aria-current", "true");
      else d.removeAttribute("aria-current");
    });
  }

  function stepWaypoint(delta) {
    var n = waypoints().length;
    paintWaypoint(((wpIndex + delta) % n + n) % n);
  }

  /* Depois de o visitante mexer, a sequência espera antes de retomar */
  function holdCycle() { wpHold = Date.now() + 15000; }

  if (!reduced) {
    setInterval(function () {
      if (document.hidden || Date.now() < wpHold) return;
      if (window.scrollY > window.innerHeight) return;   /* herói fora de vista */
      stepWaypoint(1);
    }, 6500);
  }

  var prevBtn = $("#wpPrev"), nextBtn = $("#wpNext");
  if (prevBtn) prevBtn.addEventListener("click", function () { holdCycle(); stepWaypoint(-1); });
  if (nextBtn) nextBtn.addEventListener("click", function () { holdCycle(); stepWaypoint(1); });

  /* ── Fundo em vídeo ─────────────────────────────────── */
  /* Regra: a página tem de estar bonita antes de o vídeo chegar. O poster
     entra no HTML e é ele que conta para o LCP; o vídeo só começa a
     descarregar depois do load, e não descarrega de todo se o visitante
     pediu menos movimento, activou poupança de dados ou está numa ligação
     lenta. Falhar aqui deixa o poster — que já é bonito. */
  function podeCarregarVideo() {
    if (reduced) return false;
    var c = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    if (c) {
      if (c.saveData) return false;
      if (/(^|-)2g$/.test(c.effectiveType || "")) return false;
    }
    return true;
  }

  var video = $("#heroVideo");

  function carregarVideo() {
    if (!video || !podeCarregarVideo()) return;

    var pequeno = window.matchMedia("(max-width: 1000px)").matches;
    var base = "/assets/video/mar-" + (pequeno ? "960" : "1440");

    [["video/webm", base + ".webm"], ["video/mp4", base + ".mp4"]].forEach(function (par) {
      var f = document.createElement("source");
      f.type = par[0];
      f.src = par[1];
      video.appendChild(f);
    });

    video.addEventListener("canplay", function () { video.classList.add("is-on"); }, { once: true });
    video.load();

    var p = video.play();
    /* Se o browser recusar o arranque automático, fica o poster e ninguém repara */
    if (p && p.catch) p.catch(function () {});
  }

  /* Não vale a pena gastar bateria a descodificar vídeo fora de vista */
  if (video && "IntersectionObserver" in window) {
    new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (!video.src && !video.children.length) return;
        if (e.isIntersecting) { var p = video.play(); if (p && p.catch) p.catch(function () {}); }
        else video.pause();
      });
    }, { threshold: 0.05 }).observe(video);
  }
  document.addEventListener("visibilitychange", function () {
    if (!video || !video.children.length) return;
    if (document.hidden) video.pause();
    else { var p = video.play(); if (p && p.catch) p.catch(function () {}); }
  });

  if (document.readyState === "complete") carregarVideo();
  else window.addEventListener("load", carregarVideo);

  /* ── Gaveta (mobile) ────────────────────────────────── */
  var burger = $("#burger");
  var drawer = $("#drawer");

  function setDrawer(open) {
    if (!burger || !drawer) return;
    burger.setAttribute("aria-expanded", open ? "true" : "false");
    burger.setAttribute("aria-label", open ? DICT[lang]._aria.menuClose : DICT[lang]._aria.menuOpen);
    document.body.style.overflow = open ? "hidden" : "";
    if (open) {
      drawer.hidden = false;
      requestAnimationFrame(function () { drawer.classList.add("is-open"); });
    } else {
      drawer.classList.remove("is-open");
      setTimeout(function () { if (!drawer.classList.contains("is-open")) drawer.hidden = true; }, reduced ? 0 : 350);
    }
  }

  if (burger) burger.addEventListener("click", function () {
    setDrawer(burger.getAttribute("aria-expanded") !== "true");
  });
  if (drawer) $$("a", drawer).forEach(function (a) {
    a.addEventListener("click", function () { setDrawer(false); });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && burger && burger.getAttribute("aria-expanded") === "true") {
      setDrawer(false); burger.focus();
    }
  });

  /* ── Língua ─────────────────────────────────────────── */
  /* Cada língua tem o seu URL — "/" e "/en/" — e cada página já vem escrita
     na sua língua no HTML. Aqui só se lê qual delas é, para as cadeias que
     vivem em JavaScript: waypoints, mensagens do formulário e rótulos ARIA.
     O comutador do cabeçalho são ligações, não botões: é o que torna a versão
     inglesa indexável e o que o hreflang promete aos motores de busca. */
  function pickInitialLang() {
    var l = (document.documentElement.lang || "pt").toLowerCase();
    return l.indexOf("en") === 0 ? "en" : "pt";
  }

  function applyLang(next) {
    var d = DICT[next];
    if (!d) return;
    lang = next;

    $$("[data-i18n]").forEach(function (el) {
      var v = d[el.getAttribute("data-i18n")];
      if (typeof v === "string") el.textContent = v;
    });

    document.documentElement.lang = next;
    document.title = d._meta.title;
    var desc = $('meta[name="description"]');
    if (desc) desc.setAttribute("content", d._meta.desc);

    if (burger) {
      var open = burger.getAttribute("aria-expanded") === "true";
      burger.setAttribute("aria-label", open ? d._aria.menuClose : d._aria.menuOpen);
    }

    labelDots();
    paintWaypoint(wpIndex);
    clearFormErrors();
  }

  /* ── Rail, registo de cor e estado do masthead ──────── */
  var masthead = $("#masthead");
  var railFill = $("#railFill");
  var sections = $$("[data-register]");
  var railLinks = $$(".rail__list a");
  var navLinks  = $$(".mainnav a");
  var ticking = false;

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    var mid = y + window.innerHeight * 0.35;

    if (masthead) masthead.classList.toggle("is-stuck", y > 24);

    /* Secção activa: a última cujo topo já passou a linha de leitura */
    var active = sections[0];
    for (var i = 0; i < sections.length; i++) {
      if (sections[i].offsetTop <= mid) active = sections[i];
    }
    if (active) {
      document.body.setAttribute("data-register", active.getAttribute("data-register"));
      var id = active.id;
      railLinks.forEach(function (a) {
        a.classList.toggle("is-active", a.getAttribute("href") === "#" + id);
      });
      navLinks.forEach(function (a) {
        a.classList.toggle("is-active", a.getAttribute("href") === "#" + id);
      });
    }

    if (railFill) {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      railFill.style.height = (max > 0 ? Math.min(100, (y / max) * 100) : 0) + "%";
    }

    ticking = false;
  }

  function requestScroll() {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }

  window.addEventListener("scroll", requestScroll, { passive: true });
  window.addEventListener("resize", requestScroll);

  /* ── Revelação ao scroll ────────────────────────────── */
  var revealSel = [
    ".manifesto__claim", ".manifesto__cols", ".facts",
    ".secthead", ".svc__card", ".proc__step", ".faq__item",
    ".legs", ".excerpt__fig", ".excerpt__foot",
    ".discretion__text", ".coords", ".form"
  ].join(",");

  var toReveal = $$(revealSel);

  if (reduced || !("IntersectionObserver" in window)) {
    toReveal.forEach(function (el) { el.classList.add("is-in"); });
  } else {
    toReveal.forEach(function (el) { el.classList.add("reveal"); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry, i) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        el.style.transitionDelay = Math.min(i * 70, 280) + "ms";
        el.classList.add("is-in");
        io.unobserve(el);
      });
    }, { rootMargin: "0px 0px -12% 0px", threshold: 0.12 });
    toReveal.forEach(function (el) { io.observe(el); });
  }

  /* ── Formulário ─────────────────────────────────────── */
  /* Os pedidos são entregues pelo FormSubmit, que os reencaminha por email.
     Depois de activar a conta, trocar o endereço por um alias anónimo do
     FormSubmit para deixar de o expor no código-fonte. */
  var FORM_ENDPOINT = "https://formsubmit.co/ajax/rmbsps2@gmail.com";

  var form   = $("#form");
  var status = $("#formStatus");

  /* ── Travões contra robôs ───────────────────────────── */
  /* Três sinais, nenhum deles visível para quem preenche a sério:
       1. o isco `_honey`, que só um robô preenche;
       2. o tempo — ninguém escreve nome, email e mensagem em menos de
          quatro segundos, mas um robô preenche tudo de uma vez;
       3. um evento de teclado ou rato genuíno (isTrusted), que um script
          a atribuir .value não consegue forjar.
     Quando um falha, mostramos "enviado" na mesma e não enviamos nada:
     dizer ao robô que foi apanhado só o ensina a contornar. */
  var abertoEm = Date.now();
  var houveInteracaoReal = false;

  if (form) {
    ["input", "keydown", "pointerdown"].forEach(function (evt) {
      form.addEventListener(evt, function (e) {
        if (e.isTrusted) houveInteracaoReal = true;
      }, true);
    });
  }

  function pareceRobo() {
    var isco = $("#f-hpot");
    if (isco && isco.value) return true;
    if (Date.now() - abertoEm < 4000) return true;
    if (!houveInteracaoReal) return true;
    return false;
  }

  function showError(inputId, msg) {
    var input = document.getElementById(inputId);
    var slot  = $('[data-err="' + inputId + '"]');
    if (input) input.setAttribute("aria-invalid", "true");
    if (slot) { slot.textContent = msg; slot.hidden = false; }
  }

  function clearFormErrors() {
    if (!form) return;
    $$("[data-err]", form).forEach(function (s) { s.textContent = ""; s.hidden = true; });
    $$("[aria-invalid]", form).forEach(function (i) { i.removeAttribute("aria-invalid"); });
  }

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      clearFormErrors();

      var err  = DICT[lang]._err;
      var name = $("#f-name"), mail = $("#f-mail"), msg = $("#f-msg"), gdpr = $("#f-gdpr");
      var bad  = null;

      if (!name.value.trim()) { showError("f-name", err.name); bad = bad || name; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(mail.value.trim())) { showError("f-mail", err.email); bad = bad || mail; }
      if (msg.value.trim().length < 10) { showError("f-msg", err.message); bad = bad || msg; }
      if (!gdpr.checked) { showError("f-gdpr", err.consent); bad = bad || gdpr; }

      if (bad) {
        status.textContent = err.fix;
        bad.focus();
        return;
      }

      var btn = $(".form__submit", form);

      if (pareceRobo()) {
        form.reset();
        form.classList.add("is-sent");
        status.textContent = err.sent;
        return;
      }

      status.textContent = err.sending;
      status.classList.remove("is-error");
      if (btn) btn.disabled = true;

      var when = $("#f-when");
      var payload = {
        _subject: "Almovya — novo pedido de contacto",
        _template: "table",
        _captcha: "false",
        _honey: ($("#f-hpot") || {}).value || "",
        Nome: name.value.trim(),
        Email: mail.value.trim(),
        Telefone: ($("#f-tel").value || "").trim() || "—",
        Quando: when.options[when.selectedIndex].textContent,
        Mensagem: msg.value.trim(),
        Lingua: lang
      };

      function done(ok) {
        if (btn) btn.disabled = false;
        if (ok) {
          form.reset();
          form.classList.add("is-sent");
          status.textContent = err.sent;
        } else {
          status.textContent = err.failed;
          status.classList.add("is-error");
        }
      }

      fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(payload)
      })
        .then(function (r) {
          return r.json().catch(function () { return {}; })
            .then(function (j) { return { ok: r.ok, body: j }; });
        })
        .then(function (res) {
          /* O FormSubmit devolve success como texto, não como booleano */
          var ok = res.ok && String(res.body.success) !== "false";
          done(ok);
        })
        .catch(function () { done(false); });
    });

    $$("input, textarea, select", form).forEach(function (el) {
      el.addEventListener("input", function () {
        if (el.getAttribute("aria-invalid")) {
          el.removeAttribute("aria-invalid");
          var slot = $('[data-err="' + el.id + '"]');
          if (slot) { slot.textContent = ""; slot.hidden = true; }
        }
      });
    });
  }

  /* ── Arranque ───────────────────────────────────────── */
  buildDots();
  applyLang(pickInitialLang());
  paintWaypoint(0);
  onScroll();
})();
