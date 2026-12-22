import { asset } from "@/lib/config";
import { itemUrl, normalizeName, UI_REGISTRY } from "./names";
import type { ItemResult, RegistryItem } from "./types";

function parse(raw: any): RegistryItem | null {
  if (typeof raw?.name !== "string" || !Array.isArray(raw.files)) return null;
  const files = raw.files.filter((f: any) => typeof f?.path === "string" && typeof f?.content === "string");
  if (!files.length) return null;
  return {
    name: raw.name, title: String(raw.title ?? raw.name), description: String(raw.description ?? ""),
    files: files.map((f: any) => ({ path: f.path, content: f.content })),
  };
}

async function get(url: string): Promise<ItemResult> {
  try {
    const res = await fetch(url, { credentials: "omit", signal: AbortSignal.timeout(20_000) });
    // O corpo só é lido em 200: uma resposta "pro" nunca carrega código adiante.
    if (res.status === 401 || res.status === 403) return { status: "pro" };
    if (res.status === 404) return { status: "missing" };
    if (res.status === 429) return { status: "limited" };
    if (!res.ok) return { status: "error" };
    const item = parse(await res.json());
    return item ? { status: "free", item } : { status: "error" };
  } catch {
    return { status: "error" };
  }
}

export async function fetchItem(name: string): Promise<ItemResult> {
  const clean = normalizeName(name);
  return clean ? get(itemUrl(clean)) : { status: "missing" };
}

export type DependencyKind = "ui" | "block";
export async function loadDependency(kind: DependencyKind, name: string): Promise<RegistryItem | null> {
  const r = kind === "ui" && /^[a-z0-9-]+$/.test(name) ? await get(`${UI_REGISTRY}/${name}.json`) : await fetchItem(name);
  return r.status === "free" ? r.item : null;
}

export async function fetchOriginal(name: string): Promise<ItemResult> {
  const clean = normalizeName(name);
  return clean ? get(asset(`/originals/${clean}.json`)) : { status: "missing" };
}
