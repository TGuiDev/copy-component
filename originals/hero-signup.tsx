import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function HeroSignup() {
  return (
    <section className="py-20 md:py-32">
      <div className="mx-auto flex max-w-3xl flex-col items-center px-6 text-center">
        <h1 className="text-4xl font-semibold tracking-tight text-balance md:text-6xl">
          Receba antes de emitir a próxima nota
        </h1>
        <p className="mt-5 max-w-xl text-lg text-muted-foreground">
          Envie cobranças, acompanhe pagamentos e saiba quem lembrar hoje.
        </p>
        <form className="mt-8 flex w-full max-w-md flex-col gap-3 sm:flex-row">
          <Input type="email" required aria-label="E-mail" placeholder="voce@empresa.com.br" className="h-10" />
          <Button type="submit" size="lg">
            Começar grátis
          </Button>
        </form>
        <p className="mt-4 text-sm text-muted-foreground">14 dias de teste, sem cartão.</p>
      </div>
    </section>
  );
}
