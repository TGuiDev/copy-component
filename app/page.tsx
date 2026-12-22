import Link from "next/link";
import { SearchBox } from "@/components/search-box";
import { originals } from "@/originals";

export default function Home() {
  return (
    <>
      <section className="grid gap-x-16 gap-y-10 pt-8 pb-24 md:pt-16 lg:grid-cols-[1fr_1.15fr] lg:items-center">
        <div className="min-w-0">
          <h1 className="text-5xl leading-[0.95] font-extrabold tracking-[-0.04em] text-balance md:text-7xl">
            Um componente, três vias
          </h1>
          <p className="mt-6 max-w-md text-lg text-soft">
            Digite o nome, veja o exemplo funcionando e leve o código completo em TSX, JSX ou HTML.
          </p>
        </div>
        <div className="sheets mr-5 min-w-0 border border-line bg-white-copy p-5 md:p-8">
          <SearchBox autoFocus />
        </div>
      </section>
      <section>
        <h2 className="text-2xl font-bold tracking-tight">Originais para usar à vontade</h2>
        <p className="mt-1 text-soft">Criados para este site, com licença MIT.</p>
        <ul className="mt-6 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {originals.map((o) => (
            <li key={o.name} className="flex">
              <Link href={`/o/${o.name}`} className="flex-1 bg-desk p-4 hover:bg-white-copy">
                <span className="font-semibold">{o.title}</span>
                <span className="mt-1 block text-sm text-soft">{o.description}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
