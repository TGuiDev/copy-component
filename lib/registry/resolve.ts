import type { DependencyKind } from "./client";
import type { CodeFile, RegistryItem, Resolved } from "./types";

const IMPORT = /(?:\bfrom\s*|\bimport\s*\(?\s*)["']([^"']+)["']/g;
const BUILT_IN = new Set(["react", "react-dom", "next"]);

export function importsOf(code: string): string[] {
  return [...new Set([...code.matchAll(IMPORT)].map((m) => m[1]))];
}

export function localPath(path: string): string {
  return path
    .replace(/^registry\/[^/]+\/ui\//, "components/ui/")
    .replace(/^registry\/[^/]+\/(hooks|lib)\//, "$1/")
    .replace(/^(?:block|example)\/[^/]+\//, "components/");
}

const localImports = (code: string) =>
  code.replace(/@\/registry\/[^/"']+\/ui\//g, "@/components/ui/").replace(/@\/registry\/[^/"']+\/(hooks|lib)\//g, "@/$1/");

const stripExt = (p: string) => p.replace(/\.[jt]sx?$/, "");

/** Caminho no projeto para um import local, ou null se for pacote npm. */
export function resolveLocal(from: string, spec: string): string | null {
  if (spec.startsWith("@/")) return stripExt(spec.slice(2));
  if (!spec.startsWith(".")) return null;
  const parts = from.split("/").slice(0, -1);
  for (const p of spec.split("/")) p === ".." ? parts.pop() : p !== "." && parts.push(p);
  return stripExt(parts.join("/"));
}

const packageOf = (spec: string) => spec.split("/").slice(0, spec.startsWith("@") ? 2 : 1).join("/");

export async function resolveItem(
  root: RegistryItem, load: (kind: DependencyKind, name: string) => Promise<RegistryItem | null>,
): Promise<Resolved> {
  const files = new Map<string, CodeFile>();
  const npm = new Set<string>(), missing = new Set<string>(), asked = new Set<string>();
  const add = (item: RegistryItem) => item.files.flatMap((f) => {
    const path = localPath(f.path);
    if (files.has(stripExt(path))) return [];
    const file = { path, content: localImports(f.content) };
    files.set(stripExt(path), file);
    return [file];
  });

  let queue = add(root);
  while (queue.length) {
    const wanted: { spec: string; key: string }[] = [];
    for (const file of queue) for (const spec of importsOf(file.content)) {
      const key = resolveLocal(file.path, spec);
      if (key === null) { if (!BUILT_IN.has(packageOf(spec))) npm.add(packageOf(spec)); }
      else if (!files.has(key) && !files.has(`${key}/index`) && !asked.has(key)) { asked.add(key); wanted.push({ spec, key }); }
    }
    const loaded = await Promise.all(wanted.map(({ key }) => {
      const kind: DependencyKind = /^(components\/ui|hooks|lib)\//.test(key) ? "ui" : "block";
      return load(kind, key.split("/").pop()!);
    }));
    queue = loaded.flatMap((item) => (item ? add(item) : []));
    for (const { spec, key } of wanted) if (!files.has(key) && !files.has(`${key}/index`)) missing.add(spec);
  }
  return { files: [...files.values()], npm: [...npm].sort(), missing: [...missing] };
}
