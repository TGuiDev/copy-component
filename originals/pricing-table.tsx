import { Check, Minus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const plans = [
  { name: "Básico", price: "Grátis" },
  { name: "Pro", price: "R$ 49/mês" },
  { name: "Time", price: "R$ 129/mês" },
];
const rows: { feature: string; values: (string | boolean)[] }[] = [
  { feature: "Projetos", values: ["3", "Ilimitados", "Ilimitados"] },
  { feature: "Armazenamento", values: ["1 GB", "50 GB", "500 GB"] },
  { feature: "Domínio próprio", values: [false, true, true] },
  { feature: "Histórico de versões", values: [false, true, true] },
  { feature: "Permissões por pessoa", values: [false, false, true] },
];

export function PricingTable() {
  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-5xl px-6">
        <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">Compare os planos</h2>
        <div className="mt-10">
          <Table className="min-w-xl">
            <TableHeader>
              <TableRow>
                <TableHead className="w-1/3">Recurso</TableHead>
                {plans.map((plan) => (
                  <TableHead key={plan.name} className="py-4">
                    <span className="block text-base font-medium text-foreground">{plan.name}</span>
                    <span className="font-normal text-muted-foreground">{plan.price}</span>
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((row) => (
                <TableRow key={row.feature}>
                  <TableCell className="py-4 font-medium">{row.feature}</TableCell>
                  {row.values.map((value, i) => (
                    <TableCell key={plans[i].name}>
                      {typeof value === "string" ? value : value ? (
                        <Check className="size-4" aria-label="Incluído" />
                      ) : (
                        <Minus className="size-4 text-muted-foreground" aria-label="Não incluído" />
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
              <TableRow className="hover:bg-transparent">
                <TableCell />
                {plans.map((plan) => (
                  <TableCell key={plan.name} className="py-4">
                    <Button size="sm" variant="outline">Usar o {plan.name}</Button>
                  </TableCell>
                ))}
              </TableRow>
            </TableBody>
          </Table>
        </div>
      </div>
    </section>
  );
}
