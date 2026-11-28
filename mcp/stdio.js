#!/usr/bin/env node
// Local MCP server over stdio. Reads catalog.json and taxonomy.json from this repository;
// set CKB_REMOTE=1 to load the published copy from GitHub Pages instead.
import { readFile } from "node:fs/promises";
import { createInterface } from "node:readline";
import { buildIndex, handle, SITE } from "./core.js";

const root = new URL("../", import.meta.url);
async function load(name) {
  if (!process.env.CKB_REMOTE) {
    try {
      return JSON.parse(await readFile(new URL(name, root), "utf8"));
    } catch {}
  }
  const r = await fetch(SITE + name);
  if (!r.ok) throw new Error("Cannot load " + name + ": HTTP " + r.status);
  return r.json();
}

const ready = Promise.all([load("catalog.json"), load("taxonomy.json")]).then(([c, t]) => buildIndex(c, t));
ready.catch((e) => {
  process.stderr.write("civilization-knowledge-base: " + e.message + "\n");
  process.exit(1);
});

const send = (o) => process.stdout.write(JSON.stringify(o) + "\n");
let queue = Promise.resolve(); // answer in the order received
createInterface({ input: process.stdin }).on("line", (line) => {
  if (!line.trim()) return;
  queue = queue.then(async () => {
    let m;
    try {
      m = JSON.parse(line);
    } catch {
      return send({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } });
    }
    const ix = await ready;
    for (const one of Array.isArray(m) ? m : [m]) {
      const r = handle(ix, one);
      if (r) send(r);
    }
  });
});
