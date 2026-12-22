"use client";

import { useState } from "react";

import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

const initial = [
  { id: 1, title: "Enviar proposta para a Oficina Sul", due: "Hoje", done: false },
  { id: 2, title: "Revisar contrato de aluguel", due: "Hoje", done: true },
  { id: 3, title: "Marcar vistoria do depósito", due: "Amanhã", done: false },
  { id: 4, title: "Atualizar fotos do catálogo", due: "Sexta", done: false },
  { id: 5, title: "Pagar fornecedor de embalagens", due: "Sexta", done: true },
];
type Filter = "all" | "open" | "done";

export function DashboardTasks() {
  const [tasks, setTasks] = useState(initial);
  const [filter, setFilter] = useState<Filter>("all");
  const done = tasks.filter((task) => task.done).length;
  const visible = tasks.filter((task) => filter === "all" || task.done === (filter === "done"));

  return (
    <main className="mx-auto max-w-2xl p-6 md:py-12">
      <h1 className="text-2xl font-semibold tracking-tight">Tarefas da semana</h1>
      <p className="mt-1 text-muted-foreground">{done} de {tasks.length} concluídas</p>
      <Progress value={(done / tasks.length) * 100} aria-label="Progresso da semana" className="mt-4" />
      <Tabs value={filter} onValueChange={(value) => setFilter(value as Filter)} className="mt-8">
        <TabsList>
          <TabsTrigger value="all">Todas</TabsTrigger>
          <TabsTrigger value="open">Abertas</TabsTrigger>
          <TabsTrigger value="done">Concluídas</TabsTrigger>
        </TabsList>
      </Tabs>
      <ul className="mt-4 divide-y rounded-xl border">
        {visible.map((task) => (
          <li key={task.id} className="flex items-center gap-3 p-4">
            <Checkbox
              id={`task-${task.id}`}
              checked={task.done}
              onCheckedChange={(checked) =>
                setTasks(tasks.map((t) => (t.id === task.id ? { ...t, done: checked === true } : t)))
              }
            />
            <label htmlFor={`task-${task.id}`} className={`flex-1 ${task.done ? "text-muted-foreground line-through" : ""}`}>
              {task.title}
            </label>
            <span className="text-sm text-muted-foreground">{task.due}</span>
          </li>
        ))}
      </ul>
    </main>
  );
}
