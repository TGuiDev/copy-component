import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const links = ["Loja", "Receitas", "Entregas", "Contato", "Privacidade"];

export function FooterNewsletter() {
  return (
    <footer className="bg-muted py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">Uma receita nova toda quinta</h2>
            <p className="mt-2 text-muted-foreground">Sem promoções. Cancele com um clique.</p>
          </div>
          <form className="flex w-full max-w-sm gap-2">
            <Input type="email" required aria-label="E-mail" placeholder="Seu e-mail" className="bg-background" />
            <Button type="submit">Assinar</Button>
          </form>
        </div>
        <div className="mt-12 flex flex-wrap items-center justify-between gap-6 border-t pt-6 text-sm">
          <p className="font-medium">Tempero & Cia</p>
          <nav aria-label="Rodapé" className="flex flex-wrap gap-x-6 gap-y-2 text-muted-foreground">
            {links.map((link) => (
              <a key={link} href="#" className="hover:text-foreground">{link}</a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
