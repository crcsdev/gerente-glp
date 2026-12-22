// Regressao do selo verificado: helper presente, usado junto ao
// nome e cache do service worker atualizado para publicar.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");

test("selo verificado colado ao nome", () => {
  const main = read("../index.html");
  assert.match(main, /verifiedBadgeHtml/);
  assert.match(main, /Conta verificada/);
  assert.match(main, /#1d9bf0/);
  assert.match(main, /verified !== true|verified===true/);
  assert.match(read("../sw.js"), /gerente-glp-v11/);
});
