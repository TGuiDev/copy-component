export function TestimonialSingle() {
  return (
    <section className="bg-primary py-20 text-primary-foreground md:py-28">
      <figure className="mx-auto max-w-4xl px-6">
        <blockquote className="text-2xl font-medium tracking-tight text-balance md:text-4xl">
          “Fechávamos o caixa em duas horas. Hoje termino antes de o último cliente sair.”
        </blockquote>
        <figcaption className="mt-10 flex flex-wrap items-end justify-between gap-6 border-t border-primary-foreground/20 pt-6">
          <div>
            <p className="font-medium">Caio Nunes</p>
            <p className="opacity-70">Sócio do Mercado da Vila</p>
          </div>
          <p className="text-lg">
            De 2 horas para <strong className="font-semibold">15 minutos</strong> por dia
          </p>
        </figcaption>
      </figure>
    </section>
  );
}
