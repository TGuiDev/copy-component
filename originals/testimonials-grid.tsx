import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const testimonials = [
  { name: "Lia Prado", role: "Dona de confeitaria", text: "Parei de anotar encomenda em papel. Sexta-feira deixou de ser o pior dia da semana." },
  { name: "Rui Teles", role: "Gerente de oficina", text: "O cliente acompanha o conserto pelo link e não precisa mais ligar para perguntar." },
  { name: "Bia Moura", role: "Fisioterapeuta", text: "As faltas caíram depois dos lembretes. Foi a única mudança que fizemos no mês." },
];

export function TestimonialsGrid() {
  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">Quem usa no dia a dia</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure key={t.name} className="flex flex-col justify-between gap-8 rounded-xl bg-muted p-6">
              <blockquote className="text-lg">{t.text}</blockquote>
              <figcaption className="flex items-center gap-3 text-sm">
                <Avatar>
                  <AvatarFallback className="bg-background">{t.name.split(" ").map((n) => n[0]).join("")}</AvatarFallback>
                </Avatar>
                <span>
                  <span className="block font-medium">{t.name}</span>
                  <span className="text-muted-foreground">{t.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
