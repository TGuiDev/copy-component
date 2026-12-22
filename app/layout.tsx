import "@fontsource-variable/schibsted-grotesk";
import "@fontsource-variable/martian-mono";
import "./globals.css";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: { default: "Copy Component", template: "%s · Copy Component" },
  description: "Encontre um componente, veja o exemplo e copie o código em TSX, JSX ou HTML.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="flex min-h-dvh flex-col">
        <header className="mx-auto w-full max-w-7xl px-5 py-5 md:px-8">
          <Link href="/" className="text-lg font-bold tracking-tight">Copy Component</Link>
        </header>
        <main className="isolate mx-auto w-full max-w-7xl flex-1 px-5 pb-20 md:px-8">{children}</main>
        <footer className="border-t border-line">
          <p className="mx-auto max-w-7xl px-5 py-6 text-sm text-soft md:px-8">
            Projeto independente, sem vínculo com o Shadcnblocks. Os componentes do catálogo pertencem ao{" "}
            <a className="underline underline-offset-4" href="https://www.shadcnblocks.com">Shadcnblocks.com</a>. Os originais têm licença MIT.
          </p>
        </footer>
      </body>
    </html>
  );
}
