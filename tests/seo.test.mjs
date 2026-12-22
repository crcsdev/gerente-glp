// Regressao SEO pt-BR (20/12/2026): o Gerente GLP e so em
// portugues, entao head completo sem hreflang falso: description,
// canonical, Open Graph, Twitter, JSON-LD inLanguage pt-BR com
// Organization crcs.dev, noscript com texto real, sitemap.xml so
// com a home e robots.txt real (sem cair no fallback SPA).
// Rodar: node --test tests/seo.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (name) =>
  readFileSync(new URL('../' + name, import.meta.url), 'utf8');
const html = read('index.html');

test('head SEO pt-BR completo, sem hreflang falso', () => {
  assert.ok(html.includes('<html lang="pt-BR">'));
  assert.ok(html.includes('<title>Gerente GLP</title>'));
  const desc = html.match(/<meta name="description" content="([^"]+)">/);
  assert.ok(desc && desc[1].includes('Gerente GLP'), 'meta description');
  assert.ok(html.includes(
    '<link rel="canonical" href="https://glp.crcs.pro/">'));
  assert.ok(html.includes(
    '<meta property="og:url" content="https://glp.crcs.pro/">'));
  assert.ok(html.includes('<meta property="og:title" content="Gerente GLP">'));
  assert.ok(html.includes(
    `<meta property="og:description" content="${desc[1]}">`));
  assert.ok(html.includes('<meta property="og:locale" content="pt_BR">'));
  assert.ok(html.includes('<meta name="twitter:card" content="summary">'));
  assert.ok(html.includes(
    '<meta name="twitter:title" content="Gerente GLP">'));
  assert.ok(html.includes(
    `<meta name="twitter:description" content="${desc[1]}">`));
  assert.ok(!html.includes('hreflang='), 'sem hreflang falso');
  assert.ok(!html.includes('og:locale:alternate'),
    'sem locale alternate falso');
  const ld = html.match(
    /<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.ok(ld, 'JSON-LD presente');
  const data = JSON.parse(ld[1]);
  assert.equal(data.inLanguage, 'pt-BR');
  assert.equal(data.url, 'https://glp.crcs.pro/');
  assert.equal(data.description, desc[1]);
  assert.equal(data.publisher['@type'], 'Organization');
  assert.equal(data.publisher.name, 'crcs.dev');
  const noscript = html.match(/<noscript>([\s\S]*?)<\/noscript>/);
  assert.ok(noscript && noscript[1].includes(desc[1]),
    'noscript com texto real');
  // Controles vizinhos continuam presentes.
  assert.ok(html.includes('id="app"'));
  assert.ok(html.includes("register('sw.js')"));
});

test('sitemap so com a home e robots.txt real', () => {
  const sitemap = read('sitemap.xml');
  assert.ok(sitemap.includes('<loc>https://glp.crcs.pro/</loc>'));
  assert.equal((sitemap.match(/<url>/g) || []).length, 1,
    'sitemap so com /');
  assert.ok(!sitemap.includes('hreflang='), 'sem alternate falso');
  const robots = read('robots.txt');
  assert.ok(robots.includes('User-agent: *'));
  assert.ok(robots.includes('Sitemap: https://glp.crcs.pro/sitemap.xml'));
  assert.ok(read('sw.js').includes("const CACHE = 'gerente-glp-v11';"));
});
