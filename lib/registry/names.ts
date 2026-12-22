export const REGISTRY = "https://www.shadcnblocks.com";
export const UI_REGISTRY = "https://ui.shadcn.com/r/styles/new-york-v4";

/** Aceita "Hero 1", "@shadcnblocks/hero1" ou a URL do item; devolve null se não puder ser um nome válido. */
export function normalizeName(input: string): string | null {
  const s = input
    .trim()
    .toLowerCase()
    .replace(/^((?:https?:\/\/)?(?:www\.)?shadcnblocks\.com\/[^?#]*)[?#].*$/, "$1")
    .replace(/^(?:https?:\/\/)?(?:www\.)?shadcnblocks\.com\/component\/([^/]+)\/([^/]+)/, "$1-$2")
    .replace(/^(?:https?:\/\/)?(?:www\.)?shadcnblocks\.com\/(?:r|block|component|blocks|components)\//, "")
    .replace(/^@shadcnblocks\//, "")
    .replace(/\.json$|\/$/, "")
    .replace(/\s+(?=\d+[a-z]?$)/, "")
    .replace(/\s+/g, "-");
  return s.length <= 100 && /^[a-z0-9]+(?:[-_][a-z0-9]+)*$/.test(s) ? s : null;
}

export const itemUrl = (name: string) => `${REGISTRY}/r/${name}.json`;
/** Componentes ficam em /component/<categoria>/<nome>; blocos, em /block/<nome>. */
export const officialUrl = (name: string, category: string) =>
  name.startsWith(`${category}-${category}-`)
    ? `${REGISTRY}/component/${category}/${name.slice(category.length + 1)}`
    : `${REGISTRY}/block/${name}`;
