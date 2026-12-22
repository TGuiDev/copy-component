"use client";

import { Check } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

const plans = [
  { name: "Solo", month: 29, year: 24, text: "Para quem trabalha por conta própria.", items: ["1 usuário", "50 clientes", "Suporte por e-mail"] },
  { name: "Equipe", month: 79, year: 65, text: "Para times que dividem a carteira.", items: ["8 usuários", "Clientes ilimitados", "Relatórios", "Suporte por chat"], featured: true },
  { name: "Empresa", month: 199, year: 165, text: "Para operações com várias unidades.", items: ["Usuários ilimitados", "Várias unidades", "Acesso por função", "Gerente de conta"] },
];

export function PricingPlans() {
  const [yearly, setYearly] = useState(false);

  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">Um plano para cada tamanho</h2>
          <div className="flex items-center gap-3">
            <Switch id="yearly" checked={yearly} onCheckedChange={setYearly} />
            <Label htmlFor="yearly">Pagar por ano</Label>
          </div>
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <article key={plan.name} className={`flex flex-col rounded-xl border bg-card p-6 ${plan.featured ? "border-primary" : ""}`}>
              <h3 className="text-lg font-medium">{plan.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{plan.text}</p>
              <p className="mt-6 flex items-baseline gap-1">
                <span className="text-4xl font-semibold tabular-nums">R$ {yearly ? plan.year : plan.month}</span>
                <span className="text-muted-foreground">/mês</span>
              </p>
              <ul className="my-6 flex-1 space-y-2 text-sm">
                {plan.items.map((item) => (
                  <li key={item} className="flex gap-2">
                    <Check className="mt-0.5 size-4 shrink-0" aria-hidden /> {item}
                  </li>
                ))}
              </ul>
              <Button variant={plan.featured ? "default" : "outline"}>Escolher {plan.name}</Button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
