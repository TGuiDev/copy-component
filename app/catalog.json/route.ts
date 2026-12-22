import { slimIndex } from "@/lib/registry/index-source";
import { REGISTRY } from "@/lib/registry/names";

// Gerado no build, que o GitHub Actions repete todo dia. Guarda só metadados.
export const dynamic = "force-static";

export async function GET() {
  const res = await fetch(`${REGISTRY}/r/registry.json`, { signal: AbortSignal.timeout(30_000) });
  if (!res.ok) throw new Error(`Registry respondeu ${res.status}`);
  return Response.json(slimIndex(await res.json()));
}
