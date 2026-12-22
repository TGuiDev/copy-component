# Copy Component Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: superpowers:executing-plans (execução nativa). Steps use checkbox (`- [ ]`) syntax.

**Goal:** Diretório público que mostra prévia e código TSX, JSX e HTML de componentes gratuitos do shadcnblocks, com alternativas para os Pro.

**Architecture:** O servidor Next.js fornece só o índice de metadados. O navegador busca o código no registry, resolve dependências, converte com Sucrase e executa num iframe isolado que usa um runtime próprio (`public/preview`), gerado por esbuild. O iframe devolve HTML e CSS renderizados.

**Tech Stack:** Next.js 16, React 19, Tailwind 4, Sucrase, Prettier, esbuild, Vitest, Playwright.

**Spec:** `docs/superpowers/specs/2026-12-22-copy-component-design.md`

## Global Constraints
- Resposta 401 nunca resulta em exibição de código.
- Nenhum código do shadcnblocks é gravado no servidor ou no repositório, inclusive em fixtures de teste.
- iframe com `sandbox="allow-scripts"` e nada mais.
- Parecidos: até 8 testados, 4 por vez, até 3 exibidos.
- Interface em português.

## Review Focus
- Nome com maiúsculas, espaços ou URL colada ("Hero 1"): encontra `hero1`.
- Nome malformado (`../x`): recusado sem pedido de rede.
- Dependência circular entre itens: a resolução termina.
- Componente que quebra ao renderizar: mensagem na prévia, TSX e JSX continuam.
- `</script>` ou HTML em textos: não escapa do documento exportado.

## Files
- `lib/registry/{types,names,index-source,client,resolve}.ts`: nomes, índice, busca de item, dependências
- `lib/search.ts`, `lib/similar.ts`, `lib/categories.ts`
- `lib/code/{to-jsx,compile,to-html}.ts`
- `preview/{runtime,modules}.ts(x)`, `scripts/build-preview.mjs`: runtime do iframe
- `originals/*.tsx`, `originals/index.ts`; `scripts/build-originals.mjs`: 20 originais e seu JSON
- `app/page.tsx`, `app/c/[name]/page.tsx`, `app/o/[name]/page.tsx`, `app/api/index/route.ts`
- `components/{search-box,component-view,preview-frame,code-tabs,pro-view}.tsx`
- `tests/*.test.ts`, `e2e/*.spec.ts`

### Task 1: Base, nomes, índice e busca
**Produces:** `normalizeName(s): string | null`; `slimIndex(raw): IndexItem[]` com `IndexItem = {name,title,description,category}`; `search(items, query, limit=20): IndexItem[]`; `GET /api/index`.
- [ ] Testes: `"Hero 1"` e a URL `/r/hero1.json` viram `hero1`; `"../x"` vira `null`; nome exato vem primeiro; acentos ignorados; categoria de `hero225` é `hero`.
- [ ] Implementar, passar, commit.

### Task 2: Registry no navegador
**Produces:** `fetchItem(name): Promise<ItemResult>`, união `{status:"free",item} | {status:"pro"|"missing"|"limited"|"error"}`; `resolveItem(item): Promise<{files: CodeFile[]; npm: string[]}>`; `findSimilar(name, items, fetcher): Promise<IndexItem[]>`.
- [ ] Testes: 200/401/404/429/falha de rede; 401 com corpo contendo `files` não expõe código; ciclo termina; `findSimilar` faz no máximo 8 pedidos, 4 simultâneos, e devolve no máximo 3.
- [ ] Implementar, passar, commit.

### Task 3: Conversões
**Produces:** `toJsx(tsx): Promise<string>`; `compile(files): Record<string,string>` (CommonJS por caminho de import); `toHtml({title,body,css,dark}): string`.
- [ ] Testes: tipos somem e o JSX permanece; imports só de tipo somem; `<script>` no título é escapado; `</style>` no CSS não fecha a tag.
- [ ] Implementar, passar, commit.

### Task 4: Runtime da prévia
**Consumes:** `compile`. **Produces:** `public/preview/index.html` e protocolo `postMessage`: entra `{type:"render",modules,entry,dark}`; sai `{type:"ready"} | {type:"rendered",html,css,height} | {type:"error",message}`.
- [ ] Teste no navegador: original simples renderiza; dependência desconhecida e erro de render geram `error`; `window.parent.document` é inacessível.
- [ ] Implementar com CORS em `/preview/*`, passar, commit.

### Task 5: Originais
**Produces:** `originals: {name,title,description,category}[]` e `/originals/<name>.json` no formato registry-item.
- [ ] Testes: 20 itens, 2 por categoria; todos compilam; todos renderizam em 2 temas e 3 larguras sem rolagem horizontal.
- [ ] Implementar, passar, commit.

### Task 6: Telas
- [ ] Testes no navegador com registry simulado: busca até a página; cópia de TSX, JSX e HTML; HTML baixado abre sozinho; Pro mostra link e originais e nenhum código; 404 sugere; 429 oferece nova tentativa.
- [ ] Implementar, passar, commit.

### Task 7: Verificação real
- [ ] `hero1`, `order-summary2`, `field-merging1` e `community1` no registry verdadeiro; um Pro (`hero225`).
- [ ] Lint, tipos, testes, build, README, capturas de tela, push.
