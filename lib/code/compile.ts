import { transform } from "sucrase";
import type { CodeFile } from "@/lib/registry/types";

/** CommonJS por caminho sem extensão; é o que o runtime da prévia executa. */
export function compile(files: CodeFile[]): Record<string, string> {
  return Object.fromEntries(files.filter((f) => /\.[jt]sx?$/.test(f.path)).map((f) => [
    f.path.replace(/\.[jt]sx?$/, ""),
    transform(f.content, {
      transforms: ["typescript", "jsx", "imports"], jsxRuntime: "automatic", production: true, filePath: f.path,
    }).code,
  ]));
}
