import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { OriginalView } from "@/components/original-view";
import { originals } from "@/originals";

type Props = { params: Promise<{ name: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => originals.map(({ name }) => ({ name }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { name } = await params;
  return { title: originals.find((o) => o.name === name)?.title };
}
export default async function Page({ params }: Props) {
  const { name } = await params;
  const original = originals.find((o) => o.name === name);
  if (!original) notFound();
  return <OriginalView key={name} original={original} />;
}
