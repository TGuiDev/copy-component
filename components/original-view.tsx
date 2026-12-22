"use client";
import { useEffect, useState } from "react";
import { fetchOriginal } from "@/lib/registry/client";
import type { RegistryItem } from "@/lib/registry/types";
import type { Original } from "@/originals";
import { ComponentView } from "./component-view";
import { Heading } from "./heading";

export function OriginalView({ original }: { original: Original }) {
  const [item, setItem] = useState<RegistryItem | "error" | null>(null);
  useEffect(() => { fetchOriginal(original.name).then((r) => setItem(r.status === "free" ? r.item : "error")); }, [original.name]);
  return (
    <>
      <Heading {...original}><p className="text-sm">Original deste site, licença MIT</p></Heading>
      {item === null ? <p role="status">Buscando o componente…</p>
        : item === "error" ? <p role="alert">O componente não carregou. Recarregue a página.</p>
        : <ComponentView item={item} />}
    </>
  );
}
