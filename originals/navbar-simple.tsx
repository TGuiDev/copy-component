import { Menu } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

const links = ["Recursos", "Clientes", "Preços", "Ajuda"];

export function NavbarSimple() {
  return (
    <header className="border-b">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a href="#" className="text-lg font-semibold">Varanda</a>
        <nav aria-label="Principal" className="hidden gap-1 md:flex">
          {links.map((link) => (
            <Button key={link} variant="ghost" asChild>
              <a href="#">{link}</a>
            </Button>
          ))}
        </nav>
        <div className="hidden gap-2 md:flex">
          <Button variant="outline">Entrar</Button>
          <Button>Criar conta</Button>
        </div>
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="md:hidden" aria-label="Abrir menu">
              <Menu />
            </Button>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Menu</SheetTitle>
              <SheetDescription className="sr-only">Páginas do site</SheetDescription>
            </SheetHeader>
            <nav aria-label="Celular" className="flex flex-col px-4">
              {links.map((link) => (
                <a key={link} href="#" className="border-b py-3">{link}</a>
              ))}
              <Button className="mt-6">Criar conta</Button>
              <Button variant="outline" className="mt-2">Entrar</Button>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
