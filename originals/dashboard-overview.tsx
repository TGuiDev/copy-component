import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const stats = [
  { label: "Vendas hoje", value: "R$ 4.280", note: "12% acima de ontem" },
  { label: "Pedidos", value: "37", note: "5 aguardando envio" },
  { label: "Valor médio", value: "R$ 116", note: "Estável na semana" },
];
const week = [
  { day: "Seg", value: 42 }, { day: "Ter", value: 58 }, { day: "Qua", value: 51 }, { day: "Qui", value: 74 },
  { day: "Sex", value: 96 }, { day: "Sáb", value: 88 }, { day: "Dom", value: 35 },
];
const orders = [
  { id: "1042", customer: "Lia Prado", total: "R$ 189", status: "Pago" },
  { id: "1041", customer: "Rui Teles", total: "R$ 74", status: "Enviado" },
  { id: "1040", customer: "Bia Moura", total: "R$ 312", status: "Pendente" },
];

export function DashboardOverview() {
  return (
    <main className="mx-auto max-w-6xl space-y-6 p-6">
      <h1 className="text-2xl font-semibold tracking-tight">Visão geral</h1>
      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map((stat) => (
          <Card key={stat.label} className="gap-2">
            <CardHeader>
              <CardTitle className="text-sm font-normal text-muted-foreground">{stat.label}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-semibold tabular-nums">{stat.value}</p>
              <p className="mt-1 text-sm text-muted-foreground">{stat.note}</p>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="min-w-0">
          <CardHeader>
            <CardTitle>Pedidos na semana</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="flex h-52 gap-3">
              {week.map(({ day, value }) => (
                <li key={day} className="flex flex-1 flex-col items-center gap-2 text-xs">
                  <span className="tabular-nums">{value}</span>
                  <span className="flex w-full flex-1 items-end">
                    <span className="w-full rounded-sm bg-primary" style={{ height: `${value}%` }} />
                  </span>
                  <span className="text-muted-foreground">{day}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
        <Card className="min-w-0">
          <CardHeader>
            <CardTitle>Pedidos recentes</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Pedido</TableHead>
                  <TableHead>Cliente</TableHead>
                  <TableHead>Situação</TableHead>
                  <TableHead className="text-right">Total</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {orders.map((order) => (
                  <TableRow key={order.id}>
                    <TableCell className="tabular-nums">{order.id}</TableCell>
                    <TableCell>{order.customer}</TableCell>
                    <TableCell><Badge variant="secondary">{order.status}</Badge></TableCell>
                    <TableCell className="text-right tabular-nums">{order.total}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
