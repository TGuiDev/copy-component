export function Heading({ name, title, description, children }: { name: string; title: string; description: string; children?: React.ReactNode }) {
  return (
    <div className="mb-10 flex flex-wrap items-end justify-between gap-6 pt-6">
      <div className="max-w-3xl">
        <p className="font-mono text-sm text-carbon">{name}</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-balance md:text-5xl">{title}</h1>
        <p className="mt-3 text-soft">{description}</p>
      </div>
      {children}
    </div>
  );
}
