"use client";
import { useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { CatalogView } from "./catalog-view";

export function CatalogPage() {
  const name = useSearchParams().get("name") ?? "";
  useEffect(() => { if (name) document.title = `${name} · Copy Component`; }, [name]);
  return <CatalogView key={name} name={name} />;
}
