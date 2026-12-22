const steps = [
  { title: "Importe a planilha", text: "Arraste o arquivo que você já usa.", result: "248 produtos reconhecidos" },
  { title: "Revise os preços", text: "Só aparecem os que fogem do padrão.", result: "6 preços para conferir" },
  { title: "Publique o catálogo", text: "Compartilhe um link com seus clientes.", result: "Catálogo no ar" },
];

export function FeaturesSteps() {
  return (
    <section className="bg-muted/50 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-3xl font-semibold tracking-tight text-balance md:text-4xl">
          Da planilha ao catálogo em três passos
        </h2>
        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map((step, i) => (
            <li key={step.title} className="flex flex-col rounded-xl border bg-card p-6">
              <span className="flex size-8 items-center justify-center rounded-full bg-primary text-sm font-medium text-primary-foreground">
                {i + 1}
              </span>
              <h3 className="mt-6 text-lg font-medium">{step.title}</h3>
              <p className="mt-1 text-muted-foreground">{step.text}</p>
              <p className="mt-6 border-t pt-4 text-sm font-medium">{step.result}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
