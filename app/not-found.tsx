import { SearchBox } from "@/components/search-box";

export default function NotFound() {
  return (
    <div className="max-w-xl pt-10">
      <h1 className="text-4xl font-extrabold tracking-tight">Esta página não existe</h1>
      <p className="mt-3 mb-8 text-soft">Procure o componente pelo nome.</p>
      <SearchBox />
    </div>
  );
}
