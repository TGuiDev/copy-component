const groups = [
  { title: "Produto", links: ["Recursos", "Preços", "Integrações", "Novidades"] },
  { title: "Empresa", links: ["Sobre", "Carreiras", "Imprensa"] },
  { title: "Ajuda", links: ["Central de ajuda", "Contato", "Status"] },
];

export function FooterColumns() {
  return (
    <footer className="border-t py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-10 md:grid-cols-[1.5fr_2fr]">
          <div>
            <p className="text-lg font-semibold">Varanda</p>
            <p className="mt-2 max-w-xs text-muted-foreground">Gestão simples para pequenos hotéis e pousadas.</p>
          </div>
          <nav aria-label="Rodapé" className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {groups.map((group) => (
              <div key={group.title}>
                <h2 className="text-sm font-medium">{group.title}</h2>
                <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                  {group.links.map((link) => (
                    <li key={link}>
                      <a href="#" className="hover:text-foreground">{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="mt-12 flex flex-wrap justify-between gap-4 border-t pt-6 text-sm text-muted-foreground">
          <p>© 2026 Varanda</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-foreground">Privacidade</a>
            <a href="#" className="hover:text-foreground">Termos</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
