import type { IndexItem, ItemResult } from "@/lib/registry/types";

const TRIES = 8, PARALLEL = 4, WANTED = 3;
const num = (s: string) => Number(s.match(/(\d+)[a-z]?$/)?.[1] ?? 0);

/** O índice não diz o que é gratuito; testamos poucos vizinhos para poupar o limite do registry. */
export async function findSimilar(
  name: string, items: IndexItem[], fetcher: (name: string) => Promise<ItemResult>,
): Promise<IndexItem[]> {
  const category = items.find((i) => i.name === name)?.category;
  const candidates = items
    .filter((i) => i.category === category && i.name !== name)
    .sort((a, b) => num(a.name) - num(b.name)) // os primeiros números costumam ser os gratuitos
    .slice(0, TRIES);
  const found: IndexItem[] = [];
  for (let i = 0; i < candidates.length && found.length < WANTED; i += PARALLEL) {
    const batch = candidates.slice(i, i + PARALLEL);
    const results = await Promise.all(batch.map((c) => fetcher(c.name)));
    results.forEach((r, k) => r.status === "free" && found.push(batch[k]));
    if (results.some((r) => r.status === "limited")) break;
  }
  return found.slice(0, WANTED);
}
