// Regressao lang (20/12/2026): o Gerente GLP e so em portugues,
// sem seletor de idioma, entao <html lang="pt-BR"> fixo e o correto
// (nada de lang dinamico nem notranslate). Se ganhar EN um dia, este
// teste acusa e o lang passa a seguir o idioma escolhido no boot.
// Rodar: node --test tests/lang.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const sw = readFileSync(new URL('../sw.js', import.meta.url), 'utf8');

test('lang pt-BR fixo, interface so em portugues', () => {
  assert.ok(html.includes('<html lang="pt-BR">'));
  assert.ok(!html.includes('notranslate'), 'sem notranslate');
  assert.ok(!html.includes('document.documentElement.lang'),
    'sem troca de idioma: lang nao e dinamico aqui');
  assert.ok(!/id="lang(uage)?[-"]/.test(html), 'sem seletor de idioma');
  // Controles vizinhos continuam presentes.
  assert.ok(html.includes('<title>Gerente GLP</title>'));
  assert.ok(sw.includes("const CACHE = 'gerente-glp-v12';"));
});
