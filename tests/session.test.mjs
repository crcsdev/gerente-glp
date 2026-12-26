// Regressao da sessao longa renovavel (refresh-v1): login e
// registro pedem sessionMode, refresh guardado separado no
// IndexedDB, renovacao single-flight antes de vencer e uma vez
// apos 401 (stoicApi e fetches diretos), upgrade do legado,
// logout revoga no servidor e cache do SW bumpado para publicar.
// Rodar: node --test tests/session.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const src = readFileSync(
  new URL('../index.html', import.meta.url), 'utf8');
const sw = readFileSync(new URL('../sw.js', import.meta.url), 'utf8');

test('contrato refresh-v1 completo', () => {
  assert.match(src, /STOIC_SESSION_MODE = 'refresh-v1'/);
  // Login e registro pedem a sessao longa.
  assert.equal(
    (src.match(/sessionMode:STOIC_SESSION_MODE/g) || []).length, 2);
  assert.match(src, /'stoic-refresh-token'/);
  assert.match(src, /\/auth\/session\/refresh/);
  assert.match(src, /\/auth\/session\/upgrade/);
  assert.match(src, /\/auth\/session\/logout/);
  assert.match(src, /stoicSessionPromise/); // single-flight
  assert.match(src, /stoicEnsureFresh/);
  assert.match(src, /retried/); // repete uma vez apos 401
  // Download/upload/avatar tambem renovam (stoicFetch), sem fetch
  // autenticado solto com token velho.
  assert.match(src, /stoicFetch\(`\/files\//);
  assert.match(src, /stoicFetch\('\/auth\/profile\/avatar'\)/);
  assert.ok(!src.includes("headers:{Authorization:'Bearer '+token}"),
    'sem fetch autenticado fora do stoicFetch');
  assert.ok(sw.includes("const CACHE = 'gerente-glp-v12';"),
    'cache bumpado');
});
