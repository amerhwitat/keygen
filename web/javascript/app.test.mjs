import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("Keygen Lab is local-only and exposes all supported sizes", async () => {
  const html = await readFile(new URL("./index.html", import.meta.url), "utf8");
  const app = await readFile(new URL("./app.js", import.meta.url), "utf8");
  for (const bytes of [16, 24, 32, 64]) assert.match(html, new RegExp('value="' + bytes + '"'));
  assert.match(app, /crypto\.getRandomValues/);
  assert.match(app, /navigator\.clipboard\.writeText/);
  assert.doesNotMatch(app, /fetch\s*\(|XMLHttpRequest|WebSocket/);
});
