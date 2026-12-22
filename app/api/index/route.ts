import { slimIndex } from "@/lib/registry/index-source";
import { REGISTRY } from "@/lib/registry/names";

// Gerado no build e renovado uma vez por dia. Guarda só metadados.
export const dynamic = "force-static";
export const revalidate = 86400;

export async function GET() {
  const res = await fetch(`${REGISTRY}/r/registry.json`, { signal: AbortSignal.timeout(30_000) });
  if (!res.ok) throw new Error(`Registry respondeu ${res.status}`);
  return Response.json(slimIndex(await res.json()));
}
