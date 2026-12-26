// Regressao da trava contra backup recusado em silencio no
// Gerente GLP: status persistido (ultimo sucesso + inicio da
// falha), linha "Backup salvo as HH:MM" / "Backup falhando desde
// DD/MM (motivo)", botao Tentar de novo e cache do SW bumpado.
// Rodar: node --test tests/backup-status.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const src = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const sw = readFileSync(new URL('../sw.js', import.meta.url), 'utf8');

test('status do backup persistido por aparelho', () => {
  assert.match(src, /stoic-backup-status/);
  assert.match(src, /stoicRecordBackupSuccess/);
  assert.match(src, /stoicRecordBackupFailure/);
  // Inicio da falha nao reinicia nas recusas seguintes.
  assert.match(src, /failingSince: stoicBackupRecord\.failingSince \|\|/);
});

test('linha visivel: salvo as HH:MM ou falhando desde DD/MM com motivo', () => {
  assert.match(src, /Backup salvo às /);
  assert.match(src, /Backup falhando desde /);
  assert.match(src, /sem conexão/);
  assert.match(src, /cota cheia/);
  assert.match(src, /servidor recusou/);
  assert.match(src, /stoicBackupLine\(\)/);
});

test('botao vira Tentar de novo quando esta falhando', () => {
  assert.match(src, /stoicBackupRecord\.failingSince \? 'Tentar de novo' : 'Salvar agora'/);
});

test('upload recusado guarda status HTTP para classificar o motivo', () => {
  assert.match(src, /e\.status=r\.status/);
});

test('cache do service worker bumpado para publicar', () => {
  assert.match(sw, /gerente-glp-v12/);
});
