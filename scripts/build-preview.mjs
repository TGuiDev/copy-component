import { build } from "esbuild";
import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";

const root = join(import.meta.dirname, ".."), out = join(root, "public/preview");
const require = createRequire(import.meta.url);
await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
await build({
  entryPoints: { runtime: join(root, "preview/runtime.tsx") }, outdir: out, bundle: true, splitting: true,
  format: "esm", minify: true, jsx: "automatic", target: "es2022", chunkNames: "chunks/[name]-[hash]",
  define: { "process.env.NODE_ENV": '"production"' }, alias: { "@": root }, logLevel: "warning",
});
const tailwind = join(dirname(require.resolve("@tailwindcss/browser/package.json")), "dist/index.global.js");
await cp(tailwind, join(out, "tailwind.js"));
const animate = await readFile(join(root, "node_modules/tw-animate-css/dist/tw-animate.css"), "utf8");
const theme = await readFile(join(root, "preview/theme.css"), "utf8");
await writeFile(join(out, "index.html"), `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Prévia</title>
<style type="text/tailwindcss">@import "tailwindcss";
${animate}
${theme}</style>
<script src="/preview/tailwind.js"></script>
</head>
<body><div id="root"></div><script type="module" crossorigin src="/preview/runtime.js"></script></body>
</html>
`);
