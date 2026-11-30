#!/usr/bin/env node
/**
 * sync-meta.js — copia dados do config.js para o <head> do index.html,
 * porque o WhatsApp, o Google e as redes sociais leem o HTML "cru" (sem rodar JavaScript).
 * Também gera robots.txt e sitemap.xml.
 *
 * Uso:  node scripts/sync-meta.js
 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.join(__dirname, "..");
const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root, "config.js"), "utf8"), ctx);
const C = ctx.window.SITE_CONFIG;

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const B = C.brand;
const S = C.seo || {};
const base = (S.url || "").replace(/\/+$/, "");
const title = S.title || `${B.name} | ${B.niche}${B.city ? " em " + B.city : ""}`;
const desc = S.description || B.slogan || "";
const ogImage = base && S.ogImage ? `${base}/${S.ogImage.replace(/^\//, "")}` : "";

const lines = [
  `<title>${esc(title)}</title>`,
  `<meta name="description" content="${esc(desc)}">`,
  base && `<link rel="canonical" href="${esc(base)}/">`,
  `<meta property="og:type" content="website">`,
  `<meta property="og:locale" content="pt_BR">`,
  `<meta property="og:title" content="${esc(title)}">`,
  `<meta property="og:description" content="${esc(desc)}">`,
  base && `<meta property="og:url" content="${esc(base)}/">`,
  ogImage && `<meta property="og:image" content="${esc(ogImage)}">`,
  `<meta name="twitter:card" content="summary_large_image">`,
].filter(Boolean);

const htmlPath = path.join(root, "index.html");
let html = fs.readFileSync(htmlPath, "utf8");
const re = /<!-- META:START[^]*?-->[^]*?<!-- META:END -->/;
if (!re.test(html)) {
  console.error("Marcadores META:START / META:END não encontrados no index.html");
  process.exit(1);
}
const block =
  "<!-- META:START (gerado por: node scripts/sync-meta.js — não edite à mão) -->\n  " +
  lines.join("\n  ") +
  "\n  <!-- META:END -->";
html = html.replace(re, () => block);
// também sincroniza a cor do tema no HTML estático
if (C.theme && C.theme.primary) {
  html = html.replace(/<meta name="theme-color" content="[^"]*">/, `<meta name="theme-color" content="${esc(C.theme.primary)}">`);
}
fs.writeFileSync(htmlPath, html);

if (base) {
  fs.writeFileSync(
    path.join(root, "robots.txt"),
    `User-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap.xml\n`
  );
  fs.writeFileSync(
    path.join(root, "sitemap.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${base}/</loc></url>\n</urlset>\n`
  );
}

console.log("✔ index.html, robots.txt e sitemap.xml atualizados.");
console.log("  Título:", title);
if (!base) console.log("  Aviso: preencha seo.url no config.js para gerar canonical, og:image e sitemap.");
