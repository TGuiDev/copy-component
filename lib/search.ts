import { normalizeName } from "@/lib/registry/names";
import type { IndexItem } from "@/lib/registry/types";

const fold = (s: string) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

export function search(items: IndexItem[], query: string, limit = 20): IndexItem[] {
  const words = fold(query).split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  const name = normalizeName(query);
  const scored: { item: IndexItem; score: number }[] = [];
  for (const item of items) {
    let score = 0;
    if (name && item.name === name) score = 4;
    else if (name && item.name.startsWith(name)) score = 3;
    else {
      const title = fold(`${item.name} ${item.title}`);
      if (words.every((w) => title.includes(w))) score = 2;
      else if (words.every((w) => `${title} ${fold(item.description)}`.includes(w))) score = 1;
    }
    if (score) scored.push({ item, score });
  }
  return scored
    .sort((a, b) => b.score - a.score || a.item.name.localeCompare(b.item.name, "en", { numeric: true }))
    .slice(0, limit)
    .map((s) => s.item);
}

/** Sugestões para um nome que não existe: maior prefixo em comum. */
export function closest(items: IndexItem[], name: string, limit = 6): IndexItem[] {
  for (let n = name.length; n >= 3; n--) {
    const hit = search(items, name.slice(0, n), limit);
    if (hit.length) return hit;
  }
  return [];
}

/** Peças avulsas ("poll") têm exemplos prontos no registry com o nome repetido ("poll-poll-basic-1"). */
export const examplesOf = (items: IndexItem[], name: string, limit = 6) =>
  items.filter((i) => i.name.startsWith(`${name}-${name}-`)).slice(0, limit);
