import { categoryOf } from "@/lib/categories";
import type { IndexItem } from "./types";

/** Reduz o registry a metadados: nenhum código passa daqui. */
export function slimIndex(raw: unknown): IndexItem[] {
  const items = (raw as { items?: unknown })?.items;
  if (!Array.isArray(items)) throw new Error("Índice do registry em formato inesperado");
  return items.flatMap((i) => {
    if (typeof i?.name !== "string") return [];
    return [{
      name: i.name,
      title: typeof i.title === "string" ? i.title : i.name,
      description: typeof i.description === "string" ? i.description : "",
      category: categoryOf(i.name),
    }];
  });
}
