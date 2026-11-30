/* =====================================================================
   app.js — lê o config.js e monta a página. Você não precisa editar aqui.
   ===================================================================== */
(function () {
  "use strict";

  var C = window.SITE_CONFIG;
  if (!C) {
    console.error("[template] config.js não foi carregado.");
    document.documentElement.classList.remove("js-pending");
    return;
  }

  /* ---------- utilidades ---------- */
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var get = function (path) {
    return path.split(".").reduce(function (o, k) { return o == null ? o : o[k]; }, C);
  };
  var digits = function (v) { return String(v || "").replace(/\D/g, ""); };
  var enc = encodeURIComponent;
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // cria elementos de forma segura (sem innerHTML com dados do config)
  function h(tag, props) {
    var n = document.createElement(tag);
    Object.keys(props || {}).forEach(function (k) {
      var v = props[k];
      if (v == null || v === false) return;
      if (k === "class") n.className = v;
      else if (k === "text") n.textContent = v;
      else n.setAttribute(k, v);
    });
    for (var i = 2; i < arguments.length; i++) {
      var kids = [].concat(arguments[i]);
      for (var j = 0; j < kids.length; j++) {
        var c = kids[j];
        if (c == null || c === false) continue;
        n.appendChild(c.nodeType ? c : document.createTextNode(c));
      }
    }
    return n;
  }
  function icon(id) {
    var t = document.createElement("template");
    t.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#i-' + id + '"/></svg>';
    return t.content.firstChild;
  }
  var fmtRating = function (n) { return Number(n).toLocaleString("pt-BR", { minimumFractionDigits: 1 }); };

  /* ---------- tema ---------- */
  var theme = C.theme || {};
  var root = document.documentElement.style;
  if (theme.primary) root.setProperty("--primary", theme.primary);
  if (theme.accent) root.setProperty("--accent", theme.accent);
  if (theme.whatsapp) root.setProperty("--wa", theme.whatsapp);
  var themeMeta = $('meta[name="theme-color"]');
  if (themeMeta && theme.primary) themeMeta.setAttribute("content", theme.primary);

  /* ---------- SEO (título/descrição também são gravados no HTML por sync-meta.js) ---------- */
  var B = C.brand, S = C.seo || {};
  document.title = S.title || (B.name + " | " + B.niche + (B.city ? " em " + B.city : ""));

  /* ---------- links de contato ---------- */
  var K = C.contact;
  var waNumber = digits(K.whatsapp);
  function waLink(msg) {
    return "https://wa.me/" + waNumber + "?text=" + enc(msg || K.whatsappMessage || "");
  }
  var isTouch = window.matchMedia && window.matchMedia("(pointer: coarse)").matches;
  var mailMode = K.emailMode || "auto";
  var useGmail = mailMode === "gmail" || (mailMode === "auto" && !isTouch);
  var mailHref = useGmail
    ? "https://mail.google.com/mail/?view=cm&fs=1&to=" + enc(K.email) + "&su=" + enc(K.emailSubject || "") + "&body=" + enc(K.emailBody || "")
    : "mailto:" + K.email + "?subject=" + enc(K.emailSubject || "") + "&body=" + enc(K.emailBody || "");

  $$("[data-wa]").forEach(function (a) {
    a.href = waLink();
    a.target = "_blank";
    a.rel = "noopener";
    a.dataset.method = "whatsapp";
  });
  $$("[data-mail]").forEach(function (a) {
    a.href = mailHref;
    a.dataset.method = "email";
    if (useGmail) { a.target = "_blank"; a.rel = "noopener"; }
  });

  // Mede cliques (Google Analytics / GTM, se o cliente usar)
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("[data-method]");
    if (!a) return;
    var method = a.dataset.method;
    if (typeof window.gtag === "function") window.gtag("event", "contact_click", { method: method });
    if (Array.isArray(window.dataLayer)) window.dataLayer.push({ event: "contact_click", method: method });
  });

  /* ---------- textos e atributos (data-text / data-attr) ---------- */
  $$("[data-text]").forEach(function (n) {
    var v = get(n.dataset.text);
    if (v) n.textContent = v;
    else if (n.dataset.text.indexOf("Label") === -1) n.hidden = true;
  });
  $$("[data-attr]").forEach(function (n) {
    n.dataset.attr.split(";").forEach(function (pair) {
      var p = pair.split("=");
      var v = get(p[1]);
      // só troca se for diferente, para não baixar a imagem duas vezes
      if (v && n.getAttribute(p[0]) !== v) n.setAttribute(p[0], v);
    });
  });

  /* ---------- hero ---------- */
  $("#eyebrow").textContent = B.niche + (B.city ? " • " + B.city : "");

  // marca-texto animado em um trecho do título
  var heroTitle = C.hero && C.hero.title, heroMark = C.hero && C.hero.highlight;
  if (heroTitle && heroMark && heroTitle.indexOf(heroMark) !== -1) {
    var at = heroTitle.indexOf(heroMark), h1 = $(".hero h1");
    h1.textContent = "";
    h1.appendChild(document.createTextNode(heroTitle.slice(0, at)));
    h1.appendChild(h("span", { class: "mark", text: heroMark }));
    h1.appendChild(document.createTextNode(heroTitle.slice(at + heroMark.length)));
  }

  var badges = (C.hero && C.hero.badges) || [];
  var badgeList = $("#hero-badges");
  badges.forEach(function (b) { badgeList.appendChild(h("li", {}, icon("check"), h("span", { text: b }))); });
  if (!badges.length) badgeList.hidden = true;

  var rs = C.reviews && C.reviews.summary;
  if (rs && rs.show) {
    var r = $("#hero-rating");
    r.appendChild(h("span", { class: "star", "aria-hidden": "true", text: "★★★★★ " }));
    r.appendChild(document.createTextNode(fmtRating(rs.rating) + " no Google · " + rs.count + " avaliações"));
    r.hidden = false;

    var chipR = $("#chip-rating");
    chipR.appendChild(h("span", { class: "chip__ic", "aria-hidden": "true", text: "★" }));
    chipR.appendChild(h("div", {}, h("strong", { text: fmtRating(rs.rating) }), h("small", { text: rs.count + " avaliações no Google" })));
    chipR.hidden = false;
  }

  /* ---------- história ---------- */
  var sp = $("#story-paragraphs");
  ((C.story && C.story.paragraphs) || []).forEach(function (t) { sp.appendChild(h("p", { text: t })); });
  var stats = $("#story-stats");
  var hl = (C.story && C.story.highlights) || [];
  hl.forEach(function (s) {
    stats.appendChild(h("li", {}, h("strong", { text: s.value, "data-count": s.value }), h("span", { text: s.label })));
  });
  if (!hl.length) stats.hidden = true;

  /* ---------- serviços ---------- */
  var grid = $("#services-grid");
  C.services.items.forEach(function (s) {
    grid.appendChild(h("article", { class: "card" },
      h("div", { class: "card__icon", "aria-hidden": "true", text: s.icon || "✨" }),
      h("h3", { text: s.title }),
      h("p", { text: s.description }),
      s.price ? h("p", { class: "card__price", text: s.price }) : null,
      h("a", {
        class: "card__link", href: waLink("Olá! Vim pelo site e gostaria de saber mais sobre: " + s.title + "."),
        target: "_blank", rel: "noopener", "data-method": "whatsapp", text: "Pedir pelo WhatsApp →"
      })
    ));
  });

  /* ---------- avaliações ---------- */
  var track = $("#reviews-track");
  C.reviews.items.forEach(function (rv) {
    var n = Math.max(0, Math.min(5, Number(rv.stars) || 5));
    track.appendChild(h("figure", { class: "review" },
      h("div", { class: "review__stars", role: "img", "aria-label": n + " de 5 estrelas", text: "★★★★★".slice(0, n) + "☆☆☆☆☆".slice(0, 5 - n) }),
      h("blockquote", { class: "review__text", style: "margin:.5em 0 1.1em", text: rv.text }),
      h("figcaption", { class: "review__who" },
        h("span", { class: "avatar", "aria-hidden": "true", text: (rv.name || "?").trim().charAt(0).toUpperCase() }),
        h("span", {}, rv.name, h("small", { text: rv.when || "" }))
      )
    ));
  });
  if (rs && rs.show) {
    var sum = $("#reviews-summary");
    sum.textContent = "Nota " + fmtRating(rs.rating) + " de 5 no Google, com " + rs.count + " avaliações.";
    sum.hidden = false;
  }
  if (C.reviews.googleLink) {
    var gl = $("#reviews-link");
    gl.href = C.reviews.googleLink;
    gl.hidden = false;
  }

  /* ---------- localização ---------- */
  var L = C.location;
  $("#loc-address").textContent = L.address;
  $("#footer-address").textContent = L.address;
  $("#route-btn").href = L.mapsLink || "https://www.google.com/maps/search/?api=1&query=" + enc(L.address);

  var mapSrc = L.mapsEmbed || "https://maps.google.com/maps?q=" + enc(L.address) + "&output=embed";
  $("#map-box").appendChild(h("iframe", {
    src: mapSrc, title: "Mapa com a localização de " + B.name, loading: "lazy",
    referrerpolicy: "no-referrer-when-downgrade", allowfullscreen: ""
  }));

  var DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  var DAYS_PT = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];
  var tz = L.timezone || "America/Sao_Paulo";

  function nowInTz() {
    try {
      var parts = new Intl.DateTimeFormat("en-US", { timeZone: tz, weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date());
      var map = {};
      parts.forEach(function (p) { map[p.type] = p.value; });
      var wd = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(map.weekday);
      return { day: wd, min: (Number(map.hour) % 24) * 60 + Number(map.minute) };
    } catch (e) {
      var d = new Date();
      return { day: d.getDay(), min: d.getHours() * 60 + d.getMinutes() };
    }
  }
  var toMin = function (t) { var p = t.split(":"); return Number(p[0]) * 60 + Number(p[1]); };
  function entryFor(day) {
    for (var i = 0; i < L.hours.length; i++) if (L.hours[i].days.indexOf(day) !== -1) return L.hours[i];
    return null;
  }

  var now = nowInTz();
  var list = $("#hours-list");
  L.hours.forEach(function (row) {
    list.appendChild(h("li", { class: row.days.indexOf(now.day) !== -1 ? "is-today" : "" },
      h("span", { text: row.label }),
      h("span", { text: row.open ? row.open + " às " + row.close : "Fechado" })
    ));
  });

  // selo "Aberto agora / Fechado agora"
  var badge = $("#open-badge");
  var today = entryFor(now.day);
  var isOpen = !!(today && today.open && now.min >= toMin(today.open) && now.min < toMin(today.close));
  var msg = "";
  if (isOpen) {
    msg = "Aberto agora · fecha às " + today.close;
  } else {
    for (var i = 0; i < 7; i++) {
      var d = (now.day + i) % 7, e = entryFor(d);
      if (!e || !e.open) continue;
      if (i === 0 && now.min < toMin(e.open)) { msg = "Fechado agora · abre hoje às " + e.open; break; }
      if (i === 0) continue;
      msg = "Fechado agora · abre " + (i === 1 ? "amanhã" : DAYS_PT[d]) + " às " + e.open;
      break;
    }
  }
  if (msg) {
    badge.textContent = msg;
    badge.classList.toggle("is-closed", !isOpen);
    badge.hidden = false;

    // mesmo aviso, em cartão de vidro sobre a foto do hero
    var chipO = $("#chip-open");
    chipO.classList.toggle("is-closed", !isOpen);
    chipO.appendChild(h("span", { class: "dot", "aria-hidden": "true" }));
    chipO.appendChild(document.createTextNode(isOpen ? "Aberto agora" : "Fechado agora"));
    chipO.hidden = false;
  }

  /* ---------- rodapé ---------- */
  $("#year").textContent = new Date().getFullYear();
  if (K.instagram) {
    var handle = String(K.instagram).replace(/^@/, "");
    var ig = $("#footer-instagram");
    ig.appendChild(h("a", { href: "https://instagram.com/" + handle, target: "_blank", rel: "noopener", text: "Instagram: @" + handle }));
    ig.hidden = false;
  }
  var cr = C.footer && C.footer.credit;
  if (cr && cr.text) {
    var credit = $("#footer-credit");
    credit.appendChild(cr.url ? h("a", { href: cr.url, target: "_blank", rel: "noopener", text: cr.text }) : document.createTextNode(cr.text));
  }

  /* ---------- dados estruturados (Google: negócio local) ---------- */
  var ld = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: B.name,
    description: S.description || B.slogan,
    url: S.url || undefined,
    image: S.url && S.ogImage ? S.url + "/" + S.ogImage.replace(/^\//, "") : undefined,
    telephone: waNumber ? "+" + waNumber : undefined,
    email: K.email || undefined,
    address: { "@type": "PostalAddress", streetAddress: L.address, addressCountry: "BR" },
    openingHoursSpecification: L.hours.filter(function (r) { return r.open; }).map(function (r) {
      return { "@type": "OpeningHoursSpecification", dayOfWeek: r.days.map(function (x) { return DAYS[x]; }), opens: r.open, closes: r.close };
    })
  };
  var ldTag = document.createElement("script");
  ldTag.type = "application/ld+json";
  ldTag.textContent = JSON.stringify(ld);
  document.head.appendChild(ldTag);

  /* ---------- botão flutuante ---------- */
  var fab = $("#fab"), fabBtn = $("#fab-btn"), fabMenu = $("#fab-menu"), fabBack = $("#fab-backdrop");
  function setOpen(open) {
    fab.classList.toggle("is-open", open);
    fabBtn.setAttribute("aria-expanded", String(open));
    fabMenu.hidden = !open;
    fabBack.hidden = !open;
    fabBtn.classList.remove("pulse");
  }
  fabBtn.addEventListener("click", function () { setOpen(fabBtn.getAttribute("aria-expanded") !== "true"); });
  fabBack.addEventListener("click", function () { setOpen(false); });
  fabMenu.addEventListener("click", function () { setTimeout(function () { setOpen(false); }, 200); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && fabBtn.getAttribute("aria-expanded") === "true") { setOpen(false); fabBtn.focus(); }
  });
  // chama atenção uma vez, depois de alguns segundos
  setTimeout(function () {
    if (fabBtn.getAttribute("aria-expanded") !== "true") fabBtn.classList.add("pulse");
  }, 4000);

  /* =====================================================================
     EFEITOS VISUAIS (todos opcionais: se algo falhar, o site continua ok)
     ===================================================================== */

  // barra de progresso + sombra do topo ao rolar
  var bar = $("#progress"), topbar = $(".topbar"), ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      var st = window.pageYOffset || 0;
      var max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = "scaleX(" + (max > 0 ? Math.min(1, st / max) : 0) + ")";
      topbar.classList.toggle("is-scrolled", st > 8);
      ticking = false;
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // luz que segue o cursor nos cards (só em dispositivos com mouse)
  if (window.matchMedia && window.matchMedia("(hover: hover)").matches) {
    $$(".card").forEach(function (c) {
      c.addEventListener("pointermove", function (ev) {
        var b = c.getBoundingClientRect();
        c.style.setProperty("--mx", ev.clientX - b.left + "px");
        c.style.setProperty("--my", ev.clientY - b.top + "px");
      });
    });
  }

  // números que "contam" até o valor (ex.: 2.500+)
  function countUp(el) {
    var raw = el.getAttribute("data-count") || "";
    var m = /^(\D*)([\d.,]+)(.*)$/.exec(raw);
    if (!m) return;
    var dec = m[2].indexOf(",") > -1 ? m[2].split(",")[1].length : 0;
    var target = parseFloat(m[2].replace(/\./g, "").replace(",", "."));
    if (isNaN(target)) return;
    var fmt = function (v) {
      return m[1] + v.toLocaleString("pt-BR", { minimumFractionDigits: dec, maximumFractionDigits: dec }) + m[3];
    };
    var t0 = performance.now(), dur = 1400;
    (function tick(t) {
      var p = Math.min(1, (t - t0) / dur), eased = 1 - Math.pow(1 - p, 3);
      el.textContent = p < 1 ? fmt(target * eased) : raw;
      if (p < 1) requestAnimationFrame(tick);
    })(t0);
  }

  // elementos que aparecem suavemente ao rolar
  var revealSel = ".section__head, .story__media, .story__text, .card, #reviews-track, .loc__info, .loc__map, .cta-card, .footer__in";
  var revealEls = $$(revealSel);
  if ("IntersectionObserver" in window && !reduceMotion) {
    revealEls.forEach(function (el, i) {
      el.classList.add("reveal");
      el.style.setProperty("--d", (el.classList.contains("card") ? (i % 3) * 0.09 : 0) + "s");
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        io.unobserve(el);
        el.classList.add("is-in");
        // depois da animação, remove as classes para o hover dos cards funcionar
        setTimeout(function () { el.classList.remove("reveal", "is-in"); el.style.removeProperty("--d"); }, 1300);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    revealEls.forEach(function (el) { io.observe(el); });

    var io2 = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        io2.unobserve(en.target);
        countUp(en.target);
      });
    }, { threshold: 0.8 });
    $$("[data-count]").forEach(function (el) { io2.observe(el); });
  }

  // destaca no menu a seção que está na tela (desktop)
  if ("IntersectionObserver" in window) {
    var links = {};
    $$(".nav a").forEach(function (a) { links[a.getAttribute("href")] = a; });
    var io3 = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        Object.keys(links).forEach(function (k) { links[k].removeAttribute("aria-current"); });
        var a = links["#" + en.target.id];
        if (a) a.setAttribute("aria-current", "true");
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    ["sobre", "servicos", "avaliacoes", "local"].forEach(function (id) {
      var s = document.getElementById(id);
      if (s) io3.observe(s);
    });
  }

  /* ---------- pronto: mostra a página ---------- */
  document.documentElement.classList.remove("js-pending");
  document.documentElement.classList.add("ready");
})();
