import { ArrowRight, Check } from "lucide-react";

import { Button } from "@/components/ui/button";

const activity = [
  { time: "08:10", text: "Estoque conferido", done: true },
  { time: "09:30", text: "12 pedidos separados", done: true },
  { time: "11:00", text: "Coleta da transportadora", done: false },
];

export function HeroSplit() {
  return (
    <section className="py-16 md:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-[1.2fr_1fr]">
        <div>
          <h1 className="text-4xl font-semibold tracking-tight text-balance md:text-6xl">
            O dia da loja em uma lista só
          </h1>
          <p className="mt-5 max-w-md text-lg text-muted-foreground">
            Pedidos, estoque e entregas na ordem em que precisam acontecer.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button size="lg">
              Criar minha loja <ArrowRight />
            </Button>
            <Button size="lg" variant="ghost">
              Ver um exemplo
            </Button>
          </div>
        </div>
        <div className="rounded-2xl border bg-card p-6 shadow-sm">
          <p className="font-medium">Terça-feira</p>
          <ol className="mt-4 space-y-3">
            {activity.map((item) => (
              <li key={item.time} className="flex items-center gap-3 rounded-lg bg-muted p-3 text-sm">
                <span className="text-muted-foreground tabular-nums">{item.time}</span>
                <span className="flex-1">{item.text}</span>
                {item.done ? (
                  <Check className="size-4" aria-label="Concluído" />
                ) : (
                  <span className="size-4 rounded-full border-2" aria-label="Pendente" role="img" />
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
