// Gera public/originals/<nome>.json com o componente e os arquivos do shadcn/ui (MIT) que ele usa.
// Rode depois de editar originals/*.tsx. Atrás de proxy: NODE_USE_ENV_PROXY=1.
import { build } from "esbuild";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";

const root = join(import.meta.dirname, ".."), out = join(root, "public/originals");
const load = async (contents) => {
  const r = await build({ stdin: { contents, resolveDir: root }, bundle: true, write: false, format: "esm", alias: { "@": root } });
  return import(`data:text/javascript;base64,${Buffer.from(r.outputFiles[0].contents).toString("base64")}`);
};
const { originals, resolveItem } = await load(`export * from "./originals/index"; export * from "./lib/registry/resolve";`);

const cache = new Map();
const ui = (kind, name) => {
  if (!cache.has(name)) cache.set(name, fetch(`https://ui.shadcn.com/r/styles/new-york-v4/${name}.json`).then((r) => {
    if (!r.ok) throw new Error(`${name}: HTTP ${r.status}`);
    return r.json();
  }));
  return cache.get(name);
};
await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
for (const { name, title, description } of originals) {
  const content = await readFile(join(root, `originals/${name}.tsx`), "utf8");
  const { files, missing } = await resolveItem({ name, title, description, files: [{ path: `components/${name}.tsx`, content }] }, ui);
  if (missing.length) throw new Error(`${name}: faltam ${missing}`);
  await writeFile(join(out, `${name}.json`), JSON.stringify({ name, title, description, files }, null, 2) + "\n");
}
console.log(`${originals.length} originais gerados`);
