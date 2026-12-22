import type { Page } from "@playwright/test";

const file = (name: string, content: string) => ({ name, title: `Título ${name}`, description: "Descrição", files: [{ path: `block/${name}/${name}.tsx`, content }] });
export const FREE = `import { useState } from "react";
interface Props { label?: string }
export function Hero1({ label = "Contar" }: Props) {
  const [n, setN] = useState<number>(0);
  return <section className="bg-red-500 p-8"><button onClick={() => setN(n + 1)}>{label} {n}</button><a href="/fora">sair</a></section>;
}`;
const items: Record<string, [number, unknown]> = {
  hero1: [200, file("hero1", FREE)],
  hero2: [200, file("hero2", "export const Hero2 = () => <p>dois</p>;")],
  hero9: [401, { error: "x", files: [{ path: "a.tsx", content: "CODIGO_PAGO" }] }],
  broken1: [200, file("broken1", `export function Broken1() { throw new Error("quebrou"); }`)],
  package1: [200, file("package1", `import x from "pacote-raro";\nexport const Package1 = () => <p>{x}</p>;`)],
  spy1: [200, file("spy1", `export function Spy1() { let r = "isolado"; try { r = "vazou " + window.parent.document.title; } catch {} return <p>{r}</p>; }`)],
};

/** Registry simulado: só código escrito para os testes. */
export async function mockRegistry(page: Page) {
  await page.route("**/catalog.json", (r) => r.fulfill({ json: Object.keys(items).concat("hero225").map((name) => ({ name, title: `Título ${name}`, description: "Descrição", category: name.replace(/\d+$/, "") })) }));
  await page.route("https://www.shadcnblocks.com/r/*.json", (r) => {
    const [status, json] = items[r.request().url().match(/r\/(.+)\.json/)![1]] ?? [404, {}];
    return r.fulfill({ status, json, headers: { "access-control-allow-origin": "*" } });
  });
}
export const preview = (page: Page) => page.frameLocator('iframe[title^="Exemplo"]');
