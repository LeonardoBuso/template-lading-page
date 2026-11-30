/* SCRIPT.JS — lê o SITE (config.js) e preenche a página.
   Você normalmente NÃO precisa editar este arquivo. */
(function () {
  "use strict";

  /* ---------- Utilidades ---------- */
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const ICONS = {
    whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.5 3.5A11.8 11.8 0 0 0 12 0C5.4 0 .1 5.3.1 11.9c0 2.1.5 4.1 1.6 5.9L0 24l6.4-1.7a11.9 11.9 0 0 0 5.6 1.4c6.6 0 11.9-5.3 11.9-11.9 0-3.2-1.2-6.2-3.4-8.3ZM12 21.7c-1.8 0-3.6-.5-5.1-1.4l-.4-.2-3.8 1 1-3.7-.2-.4a9.8 9.8 0 0 1-1.5-5.2C2 6.4 6.5 2 12 2c2.6 0 5.1 1 6.9 2.9a9.7 9.7 0 0 1 2.9 6.9c0 5.4-4.4 9.9-9.8 9.9Zm5.4-7.4c-.3-.1-1.7-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1a8 8 0 0 1-2.4-1.5 9 9 0 0 1-1.7-2.1c-.2-.3 0-.4.1-.6l.4-.5.3-.5c.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.9 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.5-.1 1.7-.7 1.9-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3Z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="m2.5 6.5 9.5 7 9.5-7"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 6.5V12l3.5 2"/></svg>',
    chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8.5 8.5 0 0 1-12.4 7.5L3 21l1.5-5.4A8.5 8.5 0 1 1 21 12Z"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.9L12 17.8 5.8 21.1 7 14.2 2 9.3l6.9-1L12 2Z"/></svg>'
  };
  const stars = (n = 5) => '<span class="stars" role="img" aria-label="' + n + ' de 5 estrelas">' + ICONS.star.repeat(n) + "</span>";

  /* ---------- Links de contato ---------- */
  const waUrl = (msg) => "https://wa.me/" + SITE.whatsapp.replace(/\D/g, "") + "?text=" + encodeURIComponent(msg || SITE.mensagemWhatsapp);

  function emailUrl() {
    const to = SITE.email;
    const su = encodeURIComponent(SITE.assuntoEmail);
    const body = encodeURIComponent(SITE.corpoEmail);
    // Celular: mailto abre o app de e-mail (Gmail na maioria dos Androids).
    // Computador: abre o Gmail no navegador já com assunto e texto preenchidos.
    const touch = window.matchMedia && window.matchMedia("(pointer: coarse)").matches;
    return touch
      ? "mailto:" + to + "?subject=" + su + "&body=" + body
      : "https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(to) + "&su=" + su + "&body=" + body;
  }

  /* ---------- Horários ---------- */
  const toMin = (hhmm) => { const [h, m] = hhmm.split(":").map(Number); return h * 60 + m; };
  function isOpenNow() {
    const now = new Date();
    const h = SITE.horarios[now.getDay()];
    if (!h || !h.abre) return false;
    const cur = now.getHours() * 60 + now.getMinutes();
    return cur >= toMin(h.abre) && cur < toMin(h.fecha);
  }

  /* ---------- Dados derivados ---------- */
  const E = SITE.endereco;
  const DATA = Object.assign({}, SITE, {
    enderecoCompleto: [E.rua, E.bairro, E.cidade, E.cep && "CEP " + E.cep].filter(Boolean).join(", ")
  });

  /* ---------- 1. Cores ---------- */
  const C = SITE.cores || {};
  const root = document.documentElement.style;
  if (C.principal) root.setProperty("--brand", C.principal);
  if (C.escura) root.setProperty("--ink", C.escura);
  if (C.destaque) root.setProperty("--accent", C.destaque);
  if (C.fundoClaro) root.setProperty("--surface", C.fundoClaro);
  if (C.whatsapp) root.setProperty("--wa", C.whatsapp);
  const themeMeta = $('meta[name="theme-color"]');
  if (themeMeta && C.escura) themeMeta.setAttribute("content", C.escura);

  /* ---------- 2. SEO (título, descrição, dados estruturados) ---------- */
  document.title = SITE.nome + " | " + SITE.nicho + " em " + E.cidade;
  const desc = SITE.slogan + " " + SITE.heroSubtitulo;
  $('meta[name="description"]').setAttribute("content", desc);

  const dias = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const ld = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: SITE.nome,
    description: desc,
    telephone: "+" + SITE.whatsapp.replace(/\D/g, ""),
    email: SITE.email,
    address: { "@type": "PostalAddress", streetAddress: E.rua, addressLocality: E.cidade, postalCode: E.cep, addressCountry: "BR" },
    openingHoursSpecification: SITE.horarios
      .map((h, i) => (h.abre ? { "@type": "OpeningHoursSpecification", dayOfWeek: dias[i], opens: h.abre, closes: h.fecha } : null))
      .filter(Boolean)
  };
  if (SITE.avaliacoes.length && SITE.totalAvaliacoes) {
    ld.aggregateRating = { "@type": "AggregateRating", ratingValue: SITE.notaGoogle.replace(",", "."), reviewCount: SITE.totalAvaliacoes };
  }
  const ldTag = document.createElement("script");
  ldTag.type = "application/ld+json";
  ldTag.textContent = JSON.stringify(ld);
  document.head.appendChild(ldTag);

  /* ---------- 3. Textos simples: data-bind="chave" ---------- */
  $$("[data-bind]").forEach((el) => { el.textContent = DATA[el.dataset.bind] ?? ""; });
  $("#ano").textContent = new Date().getFullYear();

  /* ---------- 4. Ícones: data-icon="nome" ---------- */
  $$("[data-icon]").forEach((el) => { el.innerHTML = ICONS[el.dataset.icon] || ""; });

  /* ---------- 5. Links: data-link="wa|email|maps|instagram" ---------- */
  $$("[data-link]").forEach((a) => {
    const t = a.dataset.link;
    if (t === "wa") a.href = waUrl();
    else if (t === "email") { a.href = emailUrl(); if (a.href.startsWith("http")) { a.target = "_blank"; } }
    else if (t === "maps") a.href = SITE.mapsLink;
    else if (t === "instagram") {
      if (SITE.instagram) { a.href = SITE.instagram; a.classList.remove("hidden"); } else a.remove();
    }
  });

  /* ---------- 6. Hero: nota do Google + foto + selo aberto/fechado ---------- */
  const notaHtml = stars(5) + '<span><strong>' + esc(SITE.notaGoogle) + "</strong> no Google (" + esc(SITE.totalAvaliacoes) + " avaliações)</span>";
  ["#nota-hero", "#nota-secao"].forEach((sel) => {
    const el = $(sel);
    if (!el || !SITE.linkAvaliacoes) return;
    el.href = SITE.linkAvaliacoes;
    el.innerHTML = notaHtml;
    el.classList.remove("hidden");
    el.classList.add("inline-flex");
  });

  function mediaBlock(target, src, alt, aspect, label, legenda) {
    const box = document.createElement("div");
    box.className = "media " + aspect;
    const fallback = '<div class="ph w-full h-full"><div>' + esc(label) + "<small>Adicione " + esc(src) + " na pasta do site</small></div></div>";
    if (src) {
      const img = new Image();
      img.alt = alt;
      img.decoding = "async";
      img.src = src;
      img.onerror = () => { box.innerHTML = fallback; };
      box.appendChild(img);
    } else {
      box.innerHTML = fallback;
    }
    target.appendChild(box);
    if (legenda) {
      const cap = document.createElement("span");
      cap.className = "badge absolute left-4 bottom-4";
      cap.textContent = legenda;
      target.appendChild(cap);
    }
    return box;
  }

  const heroMedia = $("#hero-media");
  const heroBox = mediaBlock(heroMedia, SITE.fotoHero, "Pães artesanais e croissants fresquinhos da " + SITE.nome, "aspect-[4/5] md:aspect-[4/4.6]", "Foto do estabelecimento", "");
  const heroImg = $("img", heroBox);
  if (heroImg) { heroImg.fetchPriority = "high"; heroImg.loading = "eager"; }

  const status = document.createElement("span");
  const aberto = isOpenNow();
  status.id = "hero-status";
  status.className = "badge hero-status " + (aberto ? "open" : "closed");
  status.innerHTML = "<i></i>" + (aberto ? "Aberto agora" : "Fechado agora");
  heroMedia.appendChild(status);

  /* ---------- 7. Nossa história ---------- */
  mediaBlock($("#historia-media"), SITE.fotoHistoria, "Pão artesanal fresco sobre a bancada da " + SITE.nome, "aspect-[4/3]", "Foto do dono ou da equipe", SITE.legendaFoto);
  $("#historia-textos").innerHTML = SITE.historia.map((p) => "<p>" + esc(p) + "</p>").join("");
  $("#diferenciais").innerHTML = SITE.diferenciais
    .map((d) => '<li class="flex items-start gap-3 font-semibold"><span class="mt-0.5 grid place-items-center w-6 h-6 rounded-full bg-brand text-white flex-none p-1">' + ICONS.check + "</span>" + esc(d) + "</li>")
    .join("");

  /* ---------- 8. Serviços ---------- */
  $("#servicos-grid").innerHTML = SITE.servicos
    .map((s) => {
      const msg = "Olá! Vi o site e quero saber mais sobre: " + s.nome + ".";
      return (
        '<article class="product-card">' +
        '<div class="product-photo"><img src="' + esc(s.foto || "") + '" alt="' + esc(s.nome + ": " + s.descricao) + '" loading="lazy" decoding="async"><span class="product-number" aria-hidden="true">' + esc(s.icone || "") + "</span></div>" +
        '<div class="product-content"><h3>' + esc(s.nome) + "</h3>" +
        '<p>' + esc(s.descricao) + "</p>" +
        (s.preco ? '<span class="product-price">' + esc(s.preco) + "</span>" : "") +
        '<a class="product-order" target="_blank" rel="noopener noreferrer" href="' + esc(waUrl(msg)) + '" aria-label="' + esc(SITE.ctaServico + ": " + s.nome) + '">' +
        esc(SITE.ctaServico) + ' <span aria-hidden="true">→</span></a></div>' +
        "</article>"
      );
    })
    .join("");

  /* ---------- 9. Avaliações ---------- */
  $("#avaliacoes-row").innerHTML = SITE.avaliacoes
    .map(
      (a) =>
        '<figure class="bg-surface rounded-3xl p-6 flex flex-col gap-3">' +
        stars(5) +
        '<blockquote class="text-lg flex-1">“' + esc(a.texto) + "”</blockquote>" +
        '<figcaption class="text-sm text-ink/70"><strong class="text-ink">' + esc(a.nome) + "</strong>" +
        (a.quando ? " — " + esc(a.quando) : "") + "</figcaption></figure>"
    )
    .join("");
  if (!SITE.avaliacoes.length) {
    $("#avaliacoes-row").innerHTML =
      '<article class="craft-note"><span class="craft-note-mark" aria-hidden="true">01</span><h3>Fermentação natural</h3><p>Pães feitos com tempo, cuidado e ingredientes selecionados — sem atalhos.</p></article>' +
      '<article class="craft-note"><span class="craft-note-mark" aria-hidden="true">02</span><h3>Feito todos os dias</h3><p>Receitas artesanais e fornadas fresquinhas para acompanhar sua rotina.</p></article>' +
      '<article class="craft-note"><span class="craft-note-mark" aria-hidden="true">03</span><h3>Um café sem pressa</h3><p>Seu cantinho no bairro para um café passado na hora e uma boa prosa.</p></article>';
  }

  /* ---------- 10. Horários ---------- */
  const hoje = new Date().getDay();
  $("#horarios").innerHTML = SITE.horarios
    .map((h, i) => {
      const txt = h.abre ? esc(h.abre) + " às " + esc(h.fecha) : "Fechado";
      const destaque = i === hoje ? " font-bold" : "";
      return '<li class="flex justify-between py-2' + destaque + '"><span>' + esc(h.dia) + (i === hoje ? " (hoje)" : "") + "</span><span>" + txt + "</span></li>";
    })
    .join("");
  const st = $("#status-aberto");
  st.className = "badge " + (aberto ? "open" : "closed");
  st.innerHTML = "<i></i>" + (aberto ? "Aberto" : "Fechado");

  /* ---------- 11. Mapa (carrega só quando chega perto da tela) ---------- */
  const mapa = $("#mapa");
  if (SITE.mapsEmbed) {
    const f = document.createElement("iframe");
    f.src = SITE.mapsEmbed;
    f.title = "Mapa: " + SITE.nome;
    f.loading = "lazy";
    f.referrerPolicy = "no-referrer-when-downgrade";
    f.className = "w-full h-full min-h-[320px] md:min-h-[420px] border-0";
    mapa.appendChild(f);
  } else {
    mapa.innerHTML = '<div class="ph w-full h-full min-h-[320px] md:min-h-[420px]"><div class="ph-content"><span class="ph-eyebrow">UM PONTO DE ENCONTRO</span><strong class="ph-title">O bairro fica melhor com pão quentinho.</strong><span class="ph-note">Abra o mapa e planeje uma visita à padaria.</span></div></div>';
  }

  /* ---------- 12. Créditos ---------- */
  if (SITE.creditos) $("#creditos").textContent = SITE.creditos;

  /* ---------- 13. Botão flutuante ---------- */
  const fab = $("#fab"), btn = $("#fab-btn"), panel = $("#fab-panel");
  const setOpen = (open) => {
    panel.hidden = !open;
    btn.setAttribute("aria-expanded", String(open));
    $(".fab-label", btn).textContent = open ? "Fechar" : "Fale conosco";
  };
  btn.addEventListener("click", () => setOpen(panel.hidden));
  document.addEventListener("click", (e) => { if (!fab.contains(e.target)) setOpen(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") { setOpen(false); btn.focus(); } });
  $$("a", panel).forEach((a) => a.addEventListener("click", () => setTimeout(() => setOpen(false), 150)));

  /* ---------- 14. Menu do celular + link da seção atual ---------- */
  const header = $("#header"), mBtn = $("#menu-btn"), mMenu = $("#menu-mobile");
  const setMenu = (open) => {
    mMenu.hidden = !open;
    mBtn.setAttribute("aria-expanded", String(open));
    mBtn.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    mBtn.querySelector("[data-icon]").innerHTML = open ? ICONS.close : ICONS.menu;
  };
  mBtn.addEventListener("click", () => setMenu(mMenu.hidden));
  $$("a", mMenu).forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("click", (e) => { if (!header.contains(e.target)) setMenu(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

  // Destaca no menu a seção que está na tela
  if ("IntersectionObserver" in window) {
    const links = $$('a[href^="#"]', header);
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        links.forEach((l) => l.setAttribute("aria-current", String(l.getAttribute("href") === "#" + en.target.id)));
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    ["historia", "servicos", "avaliacoes", "local"].forEach((id) => { const s = document.getElementById(id); if (s) io.observe(s); });
  }
})();
