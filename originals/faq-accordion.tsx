import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const questions = [
  { q: "Posso cancelar quando quiser?", a: "Sim. O acesso continua até o fim do período já pago." },
  { q: "Meus dados podem ser exportados?", a: "A qualquer momento, em CSV, pela tela de configurações." },
  { q: "Quantas pessoas podem usar a conta?", a: "Depende do plano. Você pode adicionar pessoas sem trocar de plano, pagando por usuário." },
  { q: "Vocês emitem nota fiscal?", a: "Sim, a nota é enviada por e-mail logo após cada pagamento." },
];

export function FaqAccordion() {
  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-[1fr_1.6fr]">
        <div>
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">Perguntas frequentes</h2>
          <p className="mt-3 text-muted-foreground">
            Não achou a sua? <a href="#contato" className="text-foreground underline underline-offset-4">Escreva para nós</a>.
          </p>
        </div>
        <Accordion type="single" collapsible defaultValue="0">
          {questions.map(({ q, a }, i) => (
            <AccordionItem key={q} value={String(i)}>
              <AccordionTrigger className="text-base">{q}</AccordionTrigger>
              <AccordionContent className="text-base text-muted-foreground">{a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
