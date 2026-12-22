import { Bell, CalendarDays, FileText, Lock, Repeat, Users } from "lucide-react";

const features = [
  { icon: CalendarDays, title: "Agenda compartilhada", text: "A equipe vê os mesmos horários, em qualquer aparelho." },
  { icon: Bell, title: "Lembretes por mensagem", text: "O cliente é avisado na véspera e confirma com um toque." },
  { icon: Repeat, title: "Horários recorrentes", text: "Repita semanalmente e altere só o dia que mudou." },
  { icon: Users, title: "Fichas de clientes", text: "Histórico e preferências ao lado de cada horário." },
  { icon: FileText, title: "Relatório mensal", text: "Atendimentos, faltas e receita em uma página." },
  { icon: Lock, title: "Acesso por função", text: "Cada pessoa vê apenas o que precisa para trabalhar." },
];

export function FeaturesGrid() {
  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="max-w-xl text-3xl font-semibold tracking-tight text-balance md:text-4xl">
          Menos tempo marcando, mais tempo atendendo
        </h2>
        <ul className="mt-12 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, text }) => (
            <li key={title}>
              <Icon className="size-6" aria-hidden />
              <h3 className="mt-4 font-medium">{title}</h3>
              <p className="mt-1 text-muted-foreground">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
