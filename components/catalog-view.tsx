"use client";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { alternativesFor } from "@/lib/alternatives";
import { categoryOf } from "@/lib/categories";
import { DERIVED_FORMATS } from "@/lib/config";
import { fetchItem } from "@/lib/registry/client";
import { itemUrl, normalizeName, officialUrl } from "@/lib/registry/names";
import type { IndexItem, ItemResult } from "@/lib/registry/types";
import { closest, examplesOf } from "@/lib/search";
import { findSimilar } from "@/lib/similar";
import { loadIndex } from "@/lib/use-index";
import { ComponentView } from "./component-view";
import { Heading } from "./heading";
import { SearchBox } from "./search-box";

const button = "inline-block bg-carbon px-5 py-2.5 font-semibold text-white hover:bg-ink";

function Cards({ items, base }: { items: { name: string; title: string; description: string }[]; base: "/c?name=" | "/o/" }) {
  return (
    <ul className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {items.map((i) => (
        <li key={i.name} className="flex">
          <Link href={`${base}${i.name}`} className="flex-1 border border-line bg-white-copy p-5 hover:border-ink">
            <span className="font-semibold">{i.title}</span>
            <span className="mt-1 line-clamp-2 text-sm text-soft">{i.description}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

function Pro({ name, index }: { name: string; index: IndexItem[] | null }) {
  const [similar, setSimilar] = useState<IndexItem[] | null>(null);
  const meta = index?.find((i) => i.name === name);
  const category = categoryOf(name), own = alternativesFor(category);
  useEffect(() => {
    if (index) findSimilar(name, index, fetchItem).then(setSimilar);
  }, [name, index]);
  return (
    <>
      <Heading name={name} title={meta?.title ?? name} description={meta?.description ?? ""}>
        <a href={officialUrl(name, category)} className={button}>Ver no Shadcnblocks</a>
      </Heading>
      <p className="border-l-4 border-carbon bg-white-copy p-5">
        <strong>Este componente é Pro.</strong> O código está disponível para assinantes no site do Shadcnblocks. Abaixo há alternativas gratuitas com código completo.
      </p>
      <section className="mt-12">
        <h2 className="text-2xl font-bold tracking-tight">{own.match ? "Originais do mesmo tipo" : "Originais que podem servir"}</h2>
        {!own.match && <p className="mt-1 text-soft">Ainda não temos um original desta categoria.</p>}
        <Cards items={own.items} base="/o/" />
      </section>
      <section className="mt-12">
        <h2 className="text-2xl font-bold tracking-tight">Gratuitos parecidos no Shadcnblocks</h2>
        {similar === null ? <p role="status" className="mt-3 text-soft">Procurando…</p>
          : similar.length ? <Cards items={similar} base="/c?name=" />
          : <p className="mt-3 text-soft">Nenhum entre os que verificamos nesta categoria.</p>}
      </section>
    </>
  );
}

export function CatalogView({ name: raw }: { name: string }) {
  const name = normalizeName(raw);
  const [result, setResult] = useState<ItemResult | null>(null);
  const [index, setIndex] = useState<IndexItem[] | null>(null);
  const load = useCallback(() => {
    setResult(null);
    fetchItem(name ?? "").then(setResult);
  }, [name]);
  useEffect(load, [load]);
  useEffect(() => { loadIndex().then(setIndex, () => setIndex([])); }, []);

  if (!result) return <p role="status" className="pt-10">Buscando {raw}…</p>;
  if (result.status === "pro") return <Pro name={name!} index={index} />;
  if (result.status === "free") {
    const { item } = result;
    const examples = examplesOf(index ?? [], item.name);
    return (
      <>
        <Heading name={item.name} title={item.title} description={item.description}>
          <p className="text-sm">
            Componente gratuito de{" "}
            <a className="font-semibold underline underline-offset-4" href={officialUrl(item.name, categoryOf(item.name))}>Shadcnblocks.com</a>
          </p>
        </Heading>
        {examples.length > 0 && (
          <section className="mb-12">
            <h2 className="text-2xl font-bold tracking-tight">Exemplos prontos com esta peça</h2>
            <p className="mt-1 text-soft">Sozinha, ela pode precisar de dados para aparecer. Alguns exemplos podem ser Pro.</p>
            <Cards items={examples} base="/c?name=" />
          </section>
        )}
        <ComponentView item={item} derived={DERIVED_FORMATS} />
        <div className="mt-8">
          <h2 className="font-bold">Instalar pelo registry oficial</h2>
          <pre className="mt-2 overflow-x-auto border border-line bg-white-copy p-4 font-mono text-xs"><code>npx shadcn@latest add {itemUrl(item.name)}</code></pre>
        </div>
      </>
    );
  }
  if (result.status === "missing") {
    const near = index && name ? closest(index, name) : [];
    return (
      <div className="pt-6">
        <h1 className="text-4xl font-extrabold tracking-tight">Não existe um componente “{raw}”</h1>
        <div className="mt-8 max-w-xl"><SearchBox /></div>
        {near.length > 0 && <section className="mt-12"><h2 className="text-2xl font-bold tracking-tight">Nomes próximos</h2><Cards items={near} base="/c?name=" /></section>}
      </div>
    );
  }
  return (
    <div className="pt-6">
      <h1 className="text-4xl font-extrabold tracking-tight">O código não carregou</h1>
      <p className="mt-3 max-w-xl text-soft">
        {result.status === "limited"
          ? "O Shadcnblocks limita quantos componentes você pode consultar por hora, e esse limite foi atingido. Espere um pouco e tente de novo."
          : "O Shadcnblocks não respondeu. Confira sua conexão e tente de novo."}
      </p>
      <button className={`${button} mt-6`} onClick={load}>Tentar de novo</button>
      <section className="mt-12">
        <h2 className="text-2xl font-bold tracking-tight">Enquanto isso, nossos originais</h2>
        <Cards items={alternativesFor(categoryOf(name ?? "")).items} base="/o/" />
      </section>
    </div>
  );
}
