"use client";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { asset } from "@/lib/config";
import type { PreviewMessage, RenderRequest } from "@/lib/preview-protocol";

export type Source = { modules: Record<string, string>; entry: string };
const WIDTHS = [["Celular", 390], ["Tablet", 820], ["Desktop", 1280]] as const;
const HEIGHT = 720;

/** Conversa com um iframe da prévia; devolve a função que encerra a escuta. */
function connect(frame: HTMLIFrameElement, request: RenderRequest, on: (m: PreviewMessage) => void) {
  const listen = (e: MessageEvent<PreviewMessage>) => {
    if (e.source !== frame.contentWindow || !e.data?.type) return;
    if (e.data.type === "ready") frame.contentWindow!.postMessage(request, "*");
    on(e.data);
  };
  window.addEventListener("message", listen);
  return () => window.removeEventListener("message", listen);
}

/** Renderiza fora de vista, em largura de desktop, e devolve o HTML e o CSS resultantes. */
export function capture(source: Source, dark: boolean): Promise<{ html: string; css: string }> {
  return new Promise((resolve, reject) => {
    const frame = document.createElement("iframe");
    frame.setAttribute("sandbox", "allow-scripts");
    frame.setAttribute("aria-hidden", "true");
    frame.tabIndex = -1;
    // Precisa continuar dentro da tela: navegadores pausam animações de iframes fora dela.
    frame.style.cssText = "position:fixed;top:0;left:0;width:1280px;height:900px;opacity:0;pointer-events:none;z-index:-1;border:0";
    const finish = (act: () => void) => { stop(); clearTimeout(timer); frame.remove(); act(); };
    const stop = connect(frame, { type: "render", ...source, dark, capture: true }, (m) => {
      if (m.type === "rendered") finish(() => resolve(m));
      if (m.type === "error") finish(() => reject(new Error(m.message)));
    });
    const timer = setTimeout(() => finish(() => reject(new Error("O exemplo demorou demais para carregar"))), 30_000);
    frame.src = asset("/preview/index.html");
    document.body.append(frame);
  });
}

function Frame({ source, dark, title }: { source: Source; dark: boolean; title: string }) {
  const ref = useRef<HTMLIFrameElement>(null);
  const [state, setState] = useState<{ status: "loading" } | { status: "ok" } | { status: "error"; message: string }>({ status: "loading" });
  useEffect(() => {
    const frame = ref.current!;
    const stop = connect(frame, { type: "render", ...source, dark }, (m) => {
      if (m.type === "rendered") setState({ status: "ok" });
      if (m.type === "error") setState({ status: "error", message: m.message });
    });
    frame.src = asset("/preview/index.html");
    return stop;
  }, [source, dark]);
  return (
    <>
      <iframe ref={ref} title={title} sandbox="allow-scripts" data-status={state.status} className="size-full" />
      {state.status !== "ok" && (
        <div role="status" className="absolute inset-0 grid place-items-center bg-white-copy p-8 text-center text-xl">
          {state.status === "loading" ? "Montando o exemplo…" : (
            <div className="max-w-xl">
              <p className="font-bold">O exemplo não pôde ser exibido</p>
              <p className="mt-2 text-soft">O componente pode precisar de dados que não vêm com ele. O código em TSX e JSX continua disponível abaixo.</p>
              <p className="mt-4 font-mono text-sm break-words">{state.message}</p>
            </div>
          )}
        </div>
      )}
    </>
  );
}

export function PreviewFrame({ source, title, dark, onDark }: { source: Source; title: string; dark: boolean; onDark: (d: boolean) => void }) {
  const box = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState<number>(1280);
  const [room, setRoom] = useState(0);
  useLayoutEffect(() => {
    if (window.innerWidth < 640) setWidth(390);
    const observer = new ResizeObserver(([e]) => setRoom(e.contentRect.width));
    observer.observe(box.current!);
    return () => observer.disconnect();
  }, []);
  const scale = room ? Math.min(1, room / width) : 1;
  const option = "px-3 py-1.5 text-sm font-medium aria-pressed:bg-ink aria-pressed:text-white";

  return (
    <section aria-label="Exemplo">
      <div className="mb-3 flex flex-wrap justify-between gap-3">
        <div role="group" aria-label="Largura" className="flex border border-ink">
          {WIDTHS.map(([label, w]) => (
            <button key={w} className={option} aria-pressed={width === w} onClick={() => setWidth(w)}>{label}</button>
          ))}
        </div>
        <div role="group" aria-label="Tema" className="flex border border-ink">
          <button className={option} aria-pressed={!dark} onClick={() => onDark(false)}>Claro</button>
          <button className={option} aria-pressed={dark} onClick={() => onDark(true)}>Escuro</button>
        </div>
      </div>
      <div ref={box} className="flex justify-center overflow-hidden" style={{ height: HEIGHT * scale }}>
        <div className="relative shrink-0 origin-top border border-line bg-white" style={{ width, height: HEIGHT, transform: `scale(${scale})`, marginInline: Math.min(0, (room - width) / 2) }}>
          <Frame key={String(dark)} source={source} dark={dark} title={`Exemplo: ${title}`} />
        </div>
      </div>
    </section>
  );
}
