const questions = [
  { q: "Qual é o prazo de entrega?", a: "Até 3 dias úteis nas capitais e até 7 nas demais cidades." },
  { q: "Como funciona a troca?", a: "Você tem 30 dias para pedir a troca, e a primeira devolução é por nossa conta." },
  { q: "Quais são as formas de pagamento?", a: "Pix, boleto e cartão em até 6 vezes sem juros." },
  { q: "Posso retirar na loja?", a: "Sim. O pedido fica pronto em 2 horas durante o horário comercial." },
  { q: "Como acompanho meu pedido?", a: "Pelo link enviado por e-mail assim que o pacote sai do estoque." },
  { q: "Vocês vendem no atacado?", a: "Sim, a partir de 20 unidades do mesmo produto." },
];

export function FaqColumns() {
  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-5xl px-6">
        <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">Antes de comprar</h2>
        <dl className="mt-10 grid gap-x-12 gap-y-10 md:grid-cols-2">
          {questions.map(({ q, a }) => (
            <div key={q} className="border-t pt-5">
              <dt className="font-medium">{q}</dt>
              <dd className="mt-2 text-muted-foreground">{a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
