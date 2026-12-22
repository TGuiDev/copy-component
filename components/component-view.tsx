"use client";
import { useEffect, useMemo, useState } from "react";
import { compile } from "@/lib/code/compile";
import { loadDependency } from "@/lib/registry/client";
import { resolveItem } from "@/lib/registry/resolve";
import type { RegistryItem, Resolved } from "@/lib/registry/types";
import { CodeTabs } from "./code-tabs";
import { PreviewFrame, type Source } from "./preview-frame";

export function ComponentView({ item, derived = true }: { item: RegistryItem; derived?: boolean }) {
  const [resolved, setResolved] = useState<Resolved | null>(null);
  const [dark, setDark] = useState(false);
  useEffect(() => {
    let live = true;
    resolveItem(item, loadDependency).then((r) => live && setResolved(r));
    return () => { live = false; };
  }, [item]);
  const source = useMemo<Source | null>(() => {
    if (!resolved) return null;
    try {
      return { modules: compile(resolved.files), entry: resolved.files[0].path.replace(/\.[jt]sx?$/, "") };
    } catch { return null; }
  }, [resolved]);

  if (!resolved) return <p role="status">Buscando os arquivos…</p>;
  return (
    <>
      {source ? <PreviewFrame source={source} title={item.title} dark={dark} onDark={setDark} />
        : <p role="alert">O exemplo não pôde ser montado. O código continua disponível abaixo.</p>}
      <CodeTabs name={item.name} title={item.title} files={resolved.files} source={source} dark={dark} formats={derived ? ["TSX", "JSX", "HTML"] : ["TSX"]} />
      {resolved.missing.length > 0 && (
        <p className="mt-4 text-sm"><strong>Arquivos que não foram encontrados:</strong> <span className="font-mono text-xs">{resolved.missing.join(", ")}</span></p>
      )}
      {resolved.npm.length > 0 && (
        <div className="mt-10">
          <h2 className="font-bold">Pacotes necessários para TSX e JSX</h2>
          <pre className="mt-2 overflow-x-auto border border-line bg-white-copy p-4 font-mono text-xs"><code>npm install {resolved.npm.join(" ")}</code></pre>
        </div>
      )}
    </>
  );
}
