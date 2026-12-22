// Serve out/ como o GitHub Pages: prefixo do repositório, páginas sem .html e CORS aberto.
import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize } from "node:path";

const out = join(import.meta.dirname, "../out"), base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const port = Number(process.argv[2] ?? 3000);
const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".woff2": "font/woff2", ".txt": "text/plain; charset=utf-8" };
const isFile = (p) => existsSync(p) && statSync(p).isFile();

createServer((req, res) => {
  let path;
  try { path = decodeURIComponent(new URL(req.url, "http://localhost").pathname); } catch { path = ""; }
  const local = path.startsWith(`${base}/`) ? join(out, normalize(path.slice(base.length))) : "";
  const file = local && [local, `${local}.html`, join(local, "index.html")].find(isFile);
  const send = file || join(out, "404.html");
  res.writeHead(file ? 200 : 404, { "Content-Type": types[extname(send)] ?? "application/octet-stream", "Access-Control-Allow-Origin": "*" });
  createReadStream(send).pipe(res);
}).listen(port, () => console.log(`http://localhost:${port}${base}/`));
