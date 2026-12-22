import { afterEach, describe, expect, it, vi } from "vitest";
import { fetchItem } from "@/lib/registry/client";
import { resolveItem } from "@/lib/registry/resolve";
import { findSimilar } from "@/lib/similar";
import type { RegistryItem } from "@/lib/registry/types";

const item = (name: string, content: string, path = `block/${name}/${name}.tsx`): RegistryItem =>
  ({ name, title: name, description: "", files: [{ path, content }] });
const reply = (status: number, body: unknown) => vi.stubGlobal("fetch", vi.fn(async () => new Response(JSON.stringify(body), { status })));
afterEach(() => vi.unstubAllGlobals());

describe("fetchItem", () => {
  it("200 é gratuito", async () => {
    reply(200, item("a", "x"));
    expect((await fetchItem("a")).status).toBe("free");
  });
  it.each([[401, "pro"], [403, "pro"], [404, "missing"], [429, "limited"], [500, "error"]])("%i -> %s", async (code, status) => {
    reply(code, item("a", "CODIGO PAGO"));
    expect(await fetchItem("a")).toEqual({ status });
  });
  it("falha de rede e resposta inválida viram erro", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => { throw new TypeError("rede"); }));
    expect(await fetchItem("a")).toEqual({ status: "error" });
    reply(200, { nada: true });
    expect(await fetchItem("a")).toEqual({ status: "error" });
  });
  it("nome malformado não gera pedido", async () => {
    reply(200, {});
    expect(await fetchItem("../x")).toEqual({ status: "missing" });
    expect(fetch).not.toHaveBeenCalled();
  });
});

describe("resolveItem", () => {
  it("resolve recursivamente, normaliza caminhos e termina em ciclos", async () => {
    const ui: Record<string, string> = {
      button: `import { X } from "@/registry/new-york-v4/ui/card"\nimport { cva } from "class-variance-authority"\nexport const Button = 1`,
      card: `import { Button } from "@/registry/new-york-v4/ui/button"\nexport const X = 1`,
    };
    const load = vi.fn(async (kind: string, name: string) => item(name, ui[name], `registry/new-york-v4/ui/${name}.tsx`));
    const r = await resolveItem(item("hero", `import { Button } from "@/components/ui/button"\nimport * as React from "react"\nexport { Hero }`), load);
    expect(r.files.map((f) => f.path)).toEqual(["components/hero.tsx", "components/ui/button.tsx", "components/ui/card.tsx"]);
    expect(r.files[1].content).toContain(`"@/components/ui/card"`);
    expect(r.npm).toEqual(["class-variance-authority"]);
    expect(r.missing).toEqual([]);
    expect(load).toHaveBeenCalledTimes(2);
  });
  it("registra dependência indisponível", async () => {
    const r = await resolveItem(item("a", `import { Z } from "@/components/shadcnblocks/z"`), async () => null);
    expect(r.missing).toEqual(["@/components/shadcnblocks/z"]);
  });
  it("nome de pacote com escopo e subcaminho", async () => {
    const r = await resolveItem(item("a", `import a from "@tanstack/react-table"\nimport { b } from "react-icons/fa6"\nimport "swiper/css"`), async () => null);
    expect(r.npm).toEqual(["@tanstack/react-table", "react-icons", "swiper"]);
  });
});

describe("findSimilar", () => {
  const all = Array.from({ length: 30 }, (_, i) => ({ name: `hero${i}`, title: "", description: "", category: "hero" }));
  it("limita pedidos, concorrência e resultados", async () => {
    let now = 0, max = 0, calls = 0;
    const r = await findSimilar("hero3", all, async () => {
      calls++; max = Math.max(max, ++now); await new Promise((r) => setTimeout(r, 2)); now--;
      return { status: "pro" };
    });
    expect(r).toEqual([]); expect(calls).toBe(8); expect(max).toBeLessThanOrEqual(4);
  });
  it("devolve até 3 e nunca o próprio item", async () => {
    const r = await findSimilar("hero3", all, async (n) => ({ status: "free", item: item(n, "") }));
    expect(r).toHaveLength(3); expect(r.map((i) => i.name)).not.toContain("hero3");
  });
});
