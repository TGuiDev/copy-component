import { Component, createElement, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { resolveLocal } from "@/lib/registry/resolve";
import type { PreviewMessage, RenderRequest } from "@/lib/preview-protocol";
import { modules as packages } from "./modules";

const send = (m: PreviewMessage) => parent.postMessage(m, "*");
let failed = false;
const fail = (e: unknown) => {
  failed = true;
  send({ type: "error", message: e instanceof Error ? e.message : String(e) });
};
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

// Sem origem própria, o acesso ao storage lança erro; componentes que o usam precisam de um em memória.
for (const name of ["localStorage", "sessionStorage"]) {
  const data = new Map<string, string>();
  Object.defineProperty(window, name, { value: {
    getItem: (k: string) => data.get(k) ?? null, setItem: (k: string, v: string) => void data.set(k, String(v)),
    removeItem: (k: string) => void data.delete(k), clear: () => data.clear(),
    key: (i: number) => [...data.keys()][i] ?? null, get length() { return data.size; },
  } });
}

/** O esbuild entrega módulos CommonJS só como `default`; aqui os exports nomeados voltam ao lugar. */
function interop(ns: any) {
  const d = ns.default;
  if (Object.keys(ns).length > 1 || !d || typeof d !== "object") return { ...ns, __esModule: true };
  return { ...d, default: d.__esModule ? d.default : d, __esModule: true };
}

class Boundary extends Component<{ children: ReactNode }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch(e: unknown) { fail(e); }
  render() { return this.state.failed ? null : this.props.children; }
}

/** Na exportação não há rolagem: tudo é tratado como visível. */
function revealAll() {
  window.IntersectionObserver = class {
    root = null; rootMargin = ""; scrollMargin = ""; thresholds = [0];
    constructor(private cb: IntersectionObserverCallback) {}
    observe(target: Element) {
      const r = target.getBoundingClientRect();
      setTimeout(() => this.cb([{ target, isIntersecting: true, intersectionRatio: 1, boundingClientRect: r, intersectionRect: r, rootBounds: null, time: performance.now() }], this as never));
    }
    unobserve() {} disconnect() {} takeRecords() { return []; }
  } as never;
}

const stylesheet = () =>
  [...document.head.querySelectorAll("style:not([type])")].map((s) => s.textContent).join("\n");

/** Espera o Tailwind gerar o CSS e o conteúdo parar de mudar. */
async function settle(min: number) {
  await wait(min);
  let last = "";
  for (let i = 0; i < 40; i++) {
    const now = stylesheet();
    if (now.includes("tailwindcss") && now === last) return;
    last = now;
    await wait(100);
  }
}

function pickComponent(mod: any) {
  const isComponent = (v: any) => typeof v === "function" || (v && typeof v === "object" && "$$typeof" in v);
  const found = isComponent(mod.default) ? mod.default
    : Object.entries(mod).find(([k, v]) => /^[A-Z]/.test(k) && isComponent(v))?.[1];
  if (!found) throw new Error("O arquivo não exporta um componente");
  return found as any;
}

async function render({ modules, entry, dark, capture }: RenderRequest) {
  document.documentElement.classList.toggle("dark", dark);
  if (capture) revealAll();

  const loaded: Record<string, any> = {};
  const specs = new Set(Object.values(modules).flatMap((code) => [...code.matchAll(/require\(["']([^"']+)["']\)/g)].map((m) => m[1])));
  await Promise.all([...specs].filter((s) => !/^(@\/|\.)/.test(s) && !/\.css$/.test(s)).map(async (s) => {
    if (!Object.hasOwn(packages, s)) throw new Error(`A prévia ainda não inclui o pacote "${s}"`);
    loaded[s] = interop(await packages[s]());
  }));

  const cache: Record<string, { exports: any }> = {};
  const requireFrom = (from: string) => (spec: string): any => {
    if (loaded[spec]) return loaded[spec];
    if (/\.css$/.test(spec)) return {};
    const base = resolveLocal(from, spec);
    const key = [base, `${base}/index`].find((k) => k !== null && Object.hasOwn(modules, k));
    if (!key) throw new Error(`Arquivo não encontrado: "${spec}"`);
    if (!cache[key]) {
      const module = (cache[key] = { exports: {} });
      new Function("require", "module", "exports", modules[key])(requireFrom(key), module, module.exports);
    }
    return cache[key].exports;
  };

  const App = pickComponent(requireFrom("")(`@/${entry}`));
  createRoot(document.getElementById("root")!).render(<Boundary>{createElement(App)}</Boundary>);
  await settle(capture ? 1500 : 50);
  if (failed) return;
  // Além do #root e do script, o body só ganha filhos quando algo é exibido em portal.
  if (!document.getElementById("root")!.childNodes.length && document.body.childElementCount <= 2)
    throw new Error("O componente não exibiu nada");
  const body = document.body.cloneNode(true) as HTMLElement;
  body.querySelectorAll("script").forEach((s) => s.remove());
  send({ type: "rendered", html: body.innerHTML.trim(), css: stylesheet() });
}

addEventListener("error", (e) => {
  if (!/ResizeObserver/.test(e.message)) fail(e.error ?? e.message);
});
// Links do exemplo não devem tirar a pessoa da prévia.
addEventListener("click", (e) => {
  const link = (e.target as Element).closest?.("a[href]");
  if (link && !link.getAttribute("href")!.startsWith("#")) e.preventDefault();
}, true);
addEventListener("submit", (e) => e.preventDefault(), true);

// Só executa código sem origem própria (iframe com sandbox). Aberta direto, a página fica inerte.
const isolated = self.origin === "null" && parent !== self;
let started = false;
addEventListener("message", (e: MessageEvent<RenderRequest>) => {
  if (!isolated || e.source !== parent || e.data?.type !== "render" || started) return;
  started = true;
  render(e.data).catch(fail);
});
if (isolated) send({ type: "ready" });
