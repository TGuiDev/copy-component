import { describe, expect, it } from "vitest";
import { compile } from "@/lib/code/compile";
import { toHtml } from "@/lib/code/to-html";
import { toJsx } from "@/lib/code/to-jsx";

const TSX = `"use client";
import { useState, type ReactNode } from "react";
import type { Foo } from "./foo";
interface P { a?: string; children: ReactNode }
export const Box = ({ a = "x", children }: P) => {
  const [n, setN] = useState<number>(0);
  return <button onClick={() => setN(n + 1)}>{a as string}{children}</button>;
};`;

describe("toJsx", () => {
  it("remove tipos e preserva JSX", async () => {
    const out = await toJsx(TSX);
    expect(out).toContain('"use client"');
    expect(out).toContain('import { useState } from "react"');
    expect(out).toContain("<button onClick={() => setN(n + 1)}>");
    expect(out).toContain("useState(0)");
    for (const s of ["interface", "ReactNode", "Foo", "as string", "<number>"]) expect(out).not.toContain(s);
  });
});

describe("compile", () => {
  it("gera CommonJS por caminho sem extensão", () => {
    const m = compile([{ path: "components/box.tsx", content: TSX }]);
    expect(Object.keys(m)).toEqual(["components/box"]);
    expect(m["components/box"]).toContain("require('react')");
    expect(m["components/box"]).not.toContain("./foo");
  });
});

describe("toHtml", () => {
  it("escapa título e CSS", async () => {
    const out = await toHtml({ title: "<script>x</script>", body: "<p>oi</p>", css: "a{content:'</style><b>'}", dark: true });
    expect(out).not.toContain("<script>");
    expect(out.match(/<\/style>/g)).toHaveLength(1);
    expect(out).toMatch(/<html[^>]*class="dark"/);
    expect(out).toContain("oi");
  });
});
