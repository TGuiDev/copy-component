import { strToU8, zipSync } from "fflate";
import type { CodeFile } from "@/lib/registry/types";

/** Vários arquivos em um texto só, cada um com o caminho no topo. */
export const joinFiles = (files: CodeFile[]) =>
  files.length === 1 ? files[0].content : files.map((f) => `// ${f.path}\n${f.content.trim()}\n`).join("\n");

export function download(name: string, files: CodeFile[]) {
  const single = files.length === 1;
  const blob = single
    ? new Blob([files[0].content], { type: "text/plain;charset=utf-8" })
    : new Blob([zipSync(Object.fromEntries(files.map((f) => [f.path, strToU8(f.content)]))) as BlobPart], { type: "application/zip" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = single ? files[0].path.split("/").pop()! : `${name}.zip`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}
