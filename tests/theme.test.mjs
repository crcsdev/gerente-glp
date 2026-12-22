// Regressao tema claro/escuro/aparelho: manual vence, aparelho
// acompanha o sistema ao vivo, boot pinta a escolha salva antes
// da primeira pintura e a preferencia mora so neste aparelho.
// Rodar: node --test tests/theme.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');

test('boot do tema antes do estilo, sem piscar ao abrir', () => {
  assert.ok(html.includes("localStorage.getItem('glp-theme')"));
  assert.ok(html.includes('dataset.theme'));
  assert.ok(html.includes('prefers-color-scheme: dark'));
  assert.ok(html.indexOf('glp-theme') < html.indexOf('<style>'),
    'boot antes da primeira pintura');
});

test('paleta escura gemea, claro historico intacto', () => {
  assert.ok(html.includes(':root[data-theme="dark"]'));
  assert.ok(html.includes('--bg: #f4f6f8'), 'claro intacto');
  assert.ok(html.includes('--brand: #0f766e'), 'teal de marca intacto');
  assert.ok(!html.includes('background: #fff; color: var(--ink)'),
    'superficies acompanham o tema');
});

test('seletor aparelho/claro/escuro persiste e segue o sistema', () => {
  assert.ok(html.includes('id="theme-select"'));
  for (const label of ['Aparelho', 'Claro', 'Escuro']) {
    assert.ok(html.includes(`'${label}'`), label);
  }
  assert.ok(html.includes('localStorage.setItem(THEME_KEY, next)'));
  assert.ok(html.includes("themeQuery.addEventListener('change', applyTheme)"),
    'aparelho acompanha o sistema ao vivo');
  assert.ok(html.includes("preference === 'system'"),
    'manual vence o sistema');
});
