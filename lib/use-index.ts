"use client";
import { useCallback, useEffect, useState } from "react";
import { asset } from "@/lib/config";
import type { IndexItem } from "@/lib/registry/types";

let pending: Promise<IndexItem[]> | null = null;
export function loadIndex(): Promise<IndexItem[]> {
  pending ??= fetch(asset("/catalog.json")).then((r) => {
    if (!r.ok) throw new Error(String(r.status));
    return r.json();
  }).catch((e) => { pending = null; throw e; });
  return pending!;
}

export function useIndex() {
  const [items, setItems] = useState<IndexItem[] | null>(null);
  const [failed, setFailed] = useState(false);
  const load = useCallback(() => {
    setFailed(false);
    loadIndex().then(setItems, () => setFailed(true));
  }, []);
  useEffect(load, [load]);
  return { items, failed, retry: load };
}
