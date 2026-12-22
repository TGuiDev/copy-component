import { ChevronDown, CreditCard, Package, Store } from "lucide-react";

import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

const products = [
  { icon: Store, name: "Loja virtual", text: "Catálogo e carrinho prontos" },
  { icon: CreditCard, name: "Pagamentos", text: "Pix, boleto e cartão" },
  { icon: Package, name: "Entregas", text: "Etiquetas e rastreio" },
];

export function NavbarDropdown() {
  return (
    <header className="p-4">
      <div className="mx-auto flex h-14 max-w-5xl items-center gap-2 rounded-full border bg-background pr-2 pl-6 shadow-sm">
        <a href="#" className="mr-auto font-semibold">Feira</a>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="rounded-full">
              Produtos <ChevronDown />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-64">
            {products.map(({ icon: Icon, name, text }) => (
              <DropdownMenuItem key={name} className="items-start gap-3 p-3">
                <Icon className="mt-0.5" />
                <span>
                  <span className="block font-medium">{name}</span>
                  <span className="text-muted-foreground">{text}</span>
                </span>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
        <Button variant="ghost" className="hidden rounded-full sm:inline-flex">Preços</Button>
        <Button className="rounded-full">Entrar</Button>
      </div>
    </header>
  );
}
