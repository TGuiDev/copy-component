import type { Metadata } from "next";
import { Suspense } from "react";
import { CatalogPage } from "@/components/catalog-page";

export const metadata: Metadata = { title: "Componente" };
export default function Page() {
  return <Suspense fallback={<p role="status" className="pt-10">Carregando…</p>}><CatalogPage /></Suspense>;
}
