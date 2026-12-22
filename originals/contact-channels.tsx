import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";

const channels = [
  { icon: MessageCircle, title: "Chat", text: "Dúvidas rápidas sobre a conta", action: "Abrir o chat", time: "Resposta em 5 minutos" },
  { icon: Mail, title: "E-mail", text: "Pedidos com arquivos ou detalhes", action: "oi@exemplo.com.br", time: "Resposta em 1 dia útil" },
  { icon: Phone, title: "Telefone", text: "Problemas que não podem esperar", action: "(11) 5555-0100", time: "Segunda a sexta, 9h às 18h" },
  { icon: MapPin, title: "Escritório", text: "Visitas com horário marcado", action: "Ver no mapa", time: "São Paulo, SP" },
];

export function ContactChannels() {
  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-5xl px-6">
        <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">Fale com a gente</h2>
        <ul className="mt-10 grid overflow-hidden rounded-xl border sm:grid-cols-2">
          {channels.map(({ icon: Icon, title, text, action, time }) => (
            <li key={title} className="-mt-px -ml-px border-t border-l p-6 md:p-8">
              <Icon className="size-5" aria-hidden />
              <h3 className="mt-4 font-medium">{title}</h3>
              <p className="text-muted-foreground">{text}</p>
              <a href="#" className="mt-4 inline-block font-medium underline underline-offset-4">{action}</a>
              <p className="mt-1 text-sm text-muted-foreground">{time}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
