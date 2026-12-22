import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { compile } from "@/lib/code/compile";
import { toJsx } from "@/lib/code/to-jsx";
import { alternativesFor } from "@/lib/alternatives";
import { originals } from "@/originals";

describe("originais", () => {
  it("são 20, dois por categoria", () => {
    expect(originals).toHaveLength(20);
    for (const c of new Set(originals.map((o) => o.category))) expect(originals.filter((o) => o.category === c)).toHaveLength(2);
  });
  it.each(originals.map((o) => o.name))("%s: JSON atualizado, compila e converte", async (name) => {
    const { files } = JSON.parse(readFileSync(`public/originals/${name}.json`, "utf8"));
    expect(files[0].content).toBe(readFileSync(`originals/${name}.tsx`, "utf8"));
    expect(Object.keys(compile(files))).toHaveLength(files.length);
    for (const f of files) await toJsx(f.content);
  });
});

describe("alternativesFor", () => {
  it.each([["hero", "hero"], ["pricing", "pricing"], ["feature", "features"], ["testimonial", "testimonials"], ["signup", "login"], ["chart-card", "dashboard"]])(
    "%s -> %s", (c, expected) => expect(alternativesFor(c).items.every((o) => o.category === expected)).toBe(true));
  it("sem equivalente, mostra a seleção geral", () => {
    const r = alternativesFor("background-pattern");
    expect(r.match).toBe(false); expect(r.items.length).toBeGreaterThan(2);
  });
});
