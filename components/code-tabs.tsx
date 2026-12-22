"use client";
import { highlight } from "sugar-high";
import { useEffect, useMemo, useRef, useState } from "react";
import { toHtml } from "@/lib/code/to-html";
import { jsxPath, toJsx } from "@/lib/code/to-jsx";
import { download, joinFiles } from "@/lib/export";
import type { CodeFile } from "@/lib/registry/types";
import { capture, type Source } from "./preview-frame";

type Format = "TSX" | "JSX" | "HTML";
type Result = { status: "loading" } | { status: "ok"; files: CodeFile[] } | { status: "error"; message: string };
const PAPER: Record<Format, string> = { TSX: "bg-white-copy", JSX: "bg-yellow-copy", HTML: "bg-pink-copy" };
const NOTE: Record<Format, string> = {
  TSX: "Código original, com os componentes de base que ele usa.",
  JSX: "O mesmo código, sem os tipos do TypeScript.",
  HTML: "Página pronta que abre no navegador, no tema escolhido acima. É estática: menus, carrosséis e animações que dependem de React não funcionam.",
};

async function build(format: Format, files: CodeFile[], source: Source | null, dark: boolean, name: string, title: string): Promise<CodeFile[]> {
  if (format === "TSX") return files;
  if (format === "JSX") return Promise.all(files.map(async (f) => ({ path: jsxPath(f.path), content: await toJsx(f.content) })));
  if (!source) throw new Error("O exemplo não pôde ser montado");
  const { html, css } = await capture(source, dark);
  return [{ path: `${name}.html`, content: await toHtml({ title, body: html, css, dark }) }];
}

export function CodeTabs({ name, title, files, source, dark, formats }: {
  name: string; title: string; files: CodeFile[]; source: Source | null; dark: boolean; formats: Format[];
}) {
  const [format, setFormat] = useState<Format>("TSX");
  const [results, setResults] = useState<Record<string, Result>>({});
  const [index, setIndex] = useState(0);
  const [notice, setNotice] = useState("");
  const tabs = useRef<Record<string, HTMLButtonElement | null>>({});
  const started = useRef(new Set<string>());
  const key = format === "HTML" ? `HTML-${dark}` : format;

  useEffect(() => {
    if (started.current.has(key)) return;
    started.current.add(key);
    const put = (r: Result) => setResults((all) => ({ ...all, [key]: r }));
    build(format, files, source, dark, name, title).then(
      (f) => put({ status: "ok", files: f }), (e) => put({ status: "error", message: e.message }));
  }, [key, format, files, source, dark, name, title]);

  const result: Result = results[key] ?? { status: "loading" };
  const list = result.status === "ok" ? result.files : [];
  const current = list[index] ?? list[0];
  const markup = useMemo(() => (current ? highlight(current.content) : ""), [current]);
  const say = (text: string) => { setNotice(text); setTimeout(() => setNotice(""), 2500); };
  const copy = (text: string, done: string) =>
    navigator.clipboard.writeText(text).then(() => say(done), () => say("O navegador bloqueou a cópia. Selecione o código e copie."));
  const select = (f: Format) => { setFormat(f); setIndex(0); };
  const action = "border border-ink px-3 py-1.5 text-sm font-semibold hover:bg-ink hover:text-white disabled:opacity-40 disabled:pointer-events-none";

  return (
    <section aria-label="Código" className="mt-12">
      <div role="tablist" aria-label="Formato do código" className="flex">
        {formats.map((f, i) => (
          <button
            key={f} ref={(el) => { tabs.current[f] = el; }} role="tab" id={`tab-${f}`} aria-selected={f === format} aria-controls="code-panel" tabIndex={f === format ? 0 : -1}
            className={`${PAPER[f]} relative border border-b-0 border-line px-6 py-3 font-mono text-sm md:px-9 ${i ? "-ml-px" : ""} ${f === format ? "z-10 font-bold" : "mt-2 pb-1 text-soft hover:text-ink"}`}
            onClick={() => select(f)}
            onKeyDown={(e) => {
              const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
              if (!step) return;
              const next = formats[(i + step + formats.length) % formats.length];
              select(next); tabs.current[next]?.focus();
            }}
          >{f}</button>
        ))}
      </div>
      <div role="tabpanel" id="code-panel" aria-labelledby={`tab-${format}`} className={`${PAPER[format]} border border-line`}>
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ink/15 p-4">
          <p className="max-w-xl text-sm">{NOTE[format]}</p>
          <div className="flex flex-wrap items-center gap-2">
            <span role="status" className="text-sm font-semibold">{notice}</span>
            {list.length > 1 && <button className={action} onClick={() => copy(current.content, "Arquivo copiado")}>Copiar arquivo</button>}
            <button className={action} disabled={!list.length} onClick={() => copy(joinFiles(list), "Código copiado")}>{list.length > 1 ? "Copiar tudo" : "Copiar"}</button>
            <button className={action} disabled={!list.length} onClick={() => download(name, list)}>Baixar</button>
          </div>
        </div>
        {list.length > 1 && (
          <div role="group" aria-label="Arquivos" className="flex gap-5 overflow-x-auto border-b border-ink/15 px-4">
            {list.map((f, i) => (
              <button key={f.path} title={f.path} aria-pressed={i === index} onClick={() => setIndex(i)}
                className="shrink-0 border-b-2 border-transparent py-2.5 font-mono text-xs aria-pressed:border-ink aria-pressed:font-bold">
                {f.path.split("/").pop()}
              </button>
            ))}
          </div>
        )}
        {result.status === "loading" && <p role="status" className="p-6">Preparando o {format}…</p>}
        {result.status === "error" && <p role="alert" className="p-6"><strong>Não foi possível gerar o {format}.</strong> {result.message}.</p>}
        {current && (
          <pre tabIndex={0} aria-label={current.path} className="code max-h-[36rem] overflow-auto p-4 font-mono text-xs leading-relaxed">
            <code dangerouslySetInnerHTML={{ __html: markup }} />
          </pre>
        )}
      </div>
    </section>
  );
}
