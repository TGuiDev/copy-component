import { describe, expect, it } from "vitest";
import { categoryOf } from "@/lib/categories";
import { slimIndex } from "@/lib/registry/index-source";
import { normalizeName } from "@/lib/registry/names";
import { examplesOf, search } from "@/lib/search";

describe("normalizeName", () => {
  it.each([
    ["Hero 1", "hero1"],
    ["  hero1 ", "hero1"],
    ["https://www.shadcnblocks.com/r/hero1.json", "hero1"],
    ["https://www.shadcnblocks.com/block/hero1", "hero1"],
    ["@shadcnblocks/hero1", "hero1"],
    ["https://www.shadcnblocks.com/block/hero1/?via=x#code", "hero1"],
    ["https://www.shadcnblocks.com/blocks/hero", "hero"],
    ["https://www.shadcnblocks.com/component/dialog/dialog-standard-4", "dialog-dialog-standard-4"],
    ["Number Flow", "number-flow"],
    ["chart-card12", "chart-card12"],
  ])("%s -> %s", (input, out) => expect(normalizeName(input)).toBe(out));
  it.each(["../x", "", "a/b", "hero1?x=1", "<b>", "a".repeat(101)])("recusa %s", (s) =>
    expect(normalizeName(s)).toBeNull());
});

describe("categoryOf", () => {
  it.each([
    ["hero225", "hero"], ["project8c", "project"], ["button-button-glow-shimmer-2", "button"],
    ["number-flow-number-flow-blur-1", "number-flow"], ["chart-card12", "chart-card"], ["copy-button", "copy-button"],
  ])("%s -> %s", (n, c) => expect(categoryOf(n)).toBe(c));
});

describe("índice e busca", () => {
  const items = slimIndex({ items: [
    { name: "hero10", title: "Hero 10", description: "Split" },
    { name: "hero1", title: "Hero 1", description: "Two columns", files: [{ content: "segredo" }] },
    { name: "pricing2", title: "Pricing 2 - Café", description: "Below the hero" },
    { name: 5 },
  ] });
  it("guarda só metadados e ignora itens inválidos", () => {
    expect(items).toHaveLength(3);
    expect(JSON.stringify(items)).not.toContain("segredo");
  });
  it("nome exato vem primeiro", () => expect(search(items, "Hero 1")[0].name).toBe("hero1"));
  it("descrição vem depois do nome", () =>
    expect(search(items, "hero").map((i) => i.name)).toEqual(["hero1", "hero10", "pricing2"]));
  it("ignora acentos", () => expect(search(items, "cafe")[0].name).toBe("pricing2"));
  it("exige todas as palavras e respeita o limite", () => {
    expect(search(items, "hero split").map((i) => i.name)).toEqual(["hero10"]);
    expect(search(items, "hero", 1)).toHaveLength(1);
    expect(search(items, "  ")).toEqual([]);
  });
});

describe("examplesOf", () => {
  const items = ["poll", "poll-poll-basic-1", "poll-poll-basic-2", "pollution-1"].map((name) => ({ name, title: "", description: "", category: "poll" }));
  it("acha os exemplos de uma peça", () => expect(examplesOf(items, "poll").map((i) => i.name)).toEqual(["poll-poll-basic-1", "poll-poll-basic-2"]));
  it("bloco comum não tem exemplos", () => expect(examplesOf(items, "hero1")).toEqual([]));
});
