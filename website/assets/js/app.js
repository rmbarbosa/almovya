/* Almovya — comportamento da página.
   Sem dependências. Tudo degrada com elegância se o JS falhar:
   o conteúdo em português já está no HTML. */

(function () {
  "use strict";

  var DICT = window.ALMOVYA_I18N;
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $  = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ── Língua ─────────────────────────────────────────── */
  var lang = "pt";

  function pickInitialLang() {
    var saved = null;
    try { saved = localStorage.getItem("almovya:lang"); } catch (e) { /* modo privado */ }
    if (saved === "pt" || saved === "en") return saved;
    var nav = (navigator.language || "pt").toLowerCase();
    return nav.indexOf("pt") === 0 ? "pt" : "en";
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

    $$(".lang__btn").forEach(function (b) {
      var on = b.getAttribute("data-lang") === next;
      b.classList.toggle("is-on", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });

    if (burger) {
      var open = burger.getAttribute("aria-expanded") === "true";
      burger.setAttribute("aria-label", open ? d._aria.menuClose : d._aria.menuOpen);
    }

    paintWaypoint(wpIndex);
    clearFormErrors();

    try { localStorage.setItem("almovya:lang", next); } catch (e) { /* ignorar */ }
  }

  $$(".lang__btn").forEach(function (b) {
    b.addEventListener("click", function () { applyLang(b.getAttribute("data-lang")); });
  });

  /* ── Herói: a linha de rumo e a leitura ─────────────── */
  var line     = $("#plotLine");
  var nodes    = $$(".plot__node");
  var wpCoord  = $("#wpCoord");
  var wpPlace  = $("#wpPlace");
  var wpNote   = $("#wpNote");
  var wpIndex  = 0;
  var wpTimer  = null;
  var wpHold   = 0;

  if (line && line.getTotalLength) {
    var len = Math.ceil(line.getTotalLength());
    line.style.setProperty("--len", len);
  }

  function paintWaypoint(i) {
    var list = DICT[lang]._wp;
    if (!list || !list[i]) return;
    wpIndex = i;
    if (wpCoord) wpCoord.textContent = list[i].coord;
    if (wpPlace) wpPlace.textContent = list[i].place;
    if (wpNote)  wpNote.textContent  = list[i].note;
    nodes.forEach(function (n, k) { n.classList.toggle("is-active", k === i); });
  }

  function stepWaypoint(delta) {
    var n = DICT[lang]._wp.length;
    paintWaypoint(((wpIndex + delta) % n + n) % n);
  }

  function holdCycle() { wpHold = Date.now() + 12000; }

  if (!reduced) {
    wpTimer = setInterval(function () {
      if (document.hidden || Date.now() < wpHold) return;
      stepWaypoint(1);
    }, 4500);
  }

  var prevBtn = $("#wpPrev"), nextBtn = $("#wpNext");
  if (prevBtn) prevBtn.addEventListener("click", function () { holdCycle(); stepWaypoint(-1); });
  if (nextBtn) nextBtn.addEventListener("click", function () { holdCycle(); stepWaypoint(1); });

  nodes.forEach(function (n, k) {
    n.style.cursor = "pointer";
    n.addEventListener("mouseenter", function () { holdCycle(); paintWaypoint(k); });
    n.addEventListener("click",      function () { holdCycle(); paintWaypoint(k); });
  });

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
    ".secthead", ".svc__card", ".proc__step",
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
  var form   = $("#form");
  var status = $("#formStatus");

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

      /* Sem backend ligado: simulamos o envio e damos retorno claro.
         Substituir por um fetch() para o endpoint real. */
      var btn = $(".form__submit", form);
      status.textContent = err.sending;
      if (btn) btn.disabled = true;

      setTimeout(function () {
        form.reset();
        form.classList.add("is-sent");
        status.textContent = err.sent;
        if (btn) btn.disabled = false;
      }, 700);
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
  applyLang(pickInitialLang());
  paintWaypoint(0);
  onScroll();
})();
