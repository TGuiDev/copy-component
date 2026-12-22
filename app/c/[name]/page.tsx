import type { Metadata } from "next";
import { CatalogView } from "@/components/catalog-view";

type Props = { params: Promise<{ name: string }> };
const read = async (p: Props["params"]) => {
  const { name } = await p;
  try { return decodeURIComponent(name); } catch { return name; }
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: await read(params) };
}
export default async function Page({ params }: Props) {
  const name = await read(params);
  return <CatalogView key={name} name={name} />;
}
