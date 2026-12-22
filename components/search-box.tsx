"use client";
import { useRouter } from "next/navigation";
import { useDeferredValue, useId, useMemo, useState } from "react";
import { normalizeName } from "@/lib/registry/names";
import { search } from "@/lib/search";
import { useIndex } from "@/lib/use-index";

export function SearchBox({ autoFocus }: { autoFocus?: boolean }) {
  const router = useRouter(), id = useId();
  const { items, failed, retry } = useIndex();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(-1);
  const [open, setOpen] = useState(false);
  const deferred = useDeferredValue(query);
  const results = useMemo(() => search(items ?? [], deferred, 8), [items, deferred]);
  const show = open && query.trim() !== "";
  const go = (name: string) => { setOpen(false); router.push(`/c?name=${encodeURIComponent(name)}`); };

  return (
    <form
      role="search"
      onSubmit={(e) => {
        e.preventDefault();
        const chosen = results[active]?.name;
        const typed = normalizeName(query);
        const exact = items?.some((i) => i.name === typed) ? typed : null;
        const target = chosen ?? exact ?? search(items ?? [], query, 1)[0]?.name ?? typed;
        if (target) go(target);
      }}
    >
      <label htmlFor={id} className="font-semibold">Nome do componente</label>
      <div className="relative mt-2">
        <div className="flex border-b-2 border-ink">
          <input
            id={id} value={query} autoFocus={autoFocus} autoComplete="off" spellCheck={false} placeholder="hero1"
            role="combobox" aria-expanded={show} aria-controls={`${id}-list`} aria-autocomplete="list"
            aria-activedescendant={show && active >= 0 ? `${id}-${active}` : undefined}
            className="min-w-0 flex-1 bg-transparent py-3 font-mono text-xl outline-none placeholder:text-soft/60 md:text-2xl"
            onChange={(e) => { setQuery(e.target.value); setActive(-1); setOpen(true); }}
            onFocus={() => setOpen(true)}
            onBlur={() => setOpen(false)}
            onKeyDown={(e) => {
              if (e.key === "Escape") setOpen(false);
              if (!show || !results.length || (e.key !== "ArrowDown" && e.key !== "ArrowUp")) return;
              e.preventDefault();
              const step = e.key === "ArrowDown" ? 1 : -1;
              setActive((a) => (a < 0 && step < 0 ? results.length - 1 : (a + step + results.length) % results.length));
            }}
          />
          <button className="my-1.5 bg-carbon px-5 font-semibold text-white hover:bg-ink">Abrir</button>
        </div>
        {show && results.length > 0 && (
          <ul id={`${id}-list`} role="listbox" aria-label="Sugestões" className="absolute inset-x-0 top-full z-20 max-h-96 overflow-auto border border-t-0 border-ink bg-white-copy">
            {results.map((r, i) => (
              <li
                key={r.name} id={`${id}-${i}`} role="option" aria-selected={i === active}
                className={`cursor-pointer px-3 py-2.5 ${i === active ? "bg-yellow-copy" : "hover:bg-desk"}`}
                onMouseDown={(e) => e.preventDefault()} onClick={() => go(r.name)}
              >
                <span className="font-mono text-sm">{r.name}</span>
                <span className="block truncate text-sm text-soft">{r.title}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
      <p className="mt-3 text-sm text-soft" role="status">
        {failed ? (
          <>A lista não carregou. <button type="button" onClick={retry} className="underline">Tentar de novo</button> ou digite o nome exato.</>
        ) : !items ? "Carregando a lista de componentes…"
          : show && !results.length ? "Nenhum componente com esse nome. Tente uma palavra como hero ou pricing."
          : `${items.length.toLocaleString("pt-BR")} componentes no catálogo. Também vale buscar por descrição.`}
      </p>
    </form>
  );
}
