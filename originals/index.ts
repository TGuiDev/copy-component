export type Original = { name: string; title: string; description: string; category: string };
const o = (category: string, name: string, title: string, description: string): Original => ({ category, name, title, description });

export const originals: Original[] = [
  o("hero", "hero-split", "Hero com cartão de atividade", "Chamada à esquerda e um cartão com a rotina do produto à direita."),
  o("hero", "hero-signup", "Hero com cadastro por e-mail", "Título central, campo de e-mail e garantias curtas."),
  o("features", "features-grid", "Recursos em grade", "Seis recursos com ícone, título e uma frase."),
  o("features", "features-steps", "Recursos em etapas", "Três etapas em sequência, com o resultado de cada uma."),
  o("pricing", "pricing-plans", "Três planos", "Planos lado a lado, com alternância entre mensal e anual."),
  o("pricing", "pricing-table", "Tabela comparativa", "Recursos por plano em uma tabela que rola no celular."),
  o("faq", "faq-accordion", "Perguntas em acordeão", "Título ao lado e respostas que abrem uma por vez."),
  o("faq", "faq-columns", "Perguntas em duas colunas", "Todas as respostas visíveis, sem interação."),
  o("testimonials", "testimonials-grid", "Depoimentos em grade", "Três relatos curtos com nome e função."),
  o("testimonials", "testimonial-single", "Depoimento em destaque", "Uma citação grande com o resultado obtido."),
  o("footer", "footer-columns", "Rodapé com colunas", "Marca, três grupos de links e linha legal."),
  o("footer", "footer-newsletter", "Rodapé com newsletter", "Inscrição por e-mail e links em uma linha."),
  o("navbar", "navbar-simple", "Menu com painel lateral", "Links no desktop e painel lateral no celular."),
  o("navbar", "navbar-dropdown", "Menu com submenu", "Submenu de produtos com descrição de cada item."),
  o("contact", "contact-form", "Formulário de contato", "Nome, e-mail, assunto e mensagem, com confirmação de envio."),
  o("contact", "contact-channels", "Canais de contato", "Quatro formas de falar com a empresa e o prazo de resposta."),
  o("login", "login-card", "Login em cartão", "E-mail, senha com opção de mostrar e link de recuperação."),
  o("login", "login-split", "Login em duas colunas", "Formulário de um lado e mensagem da marca do outro."),
  o("dashboard", "dashboard-overview", "Painel de vendas", "Indicadores, barras da semana e pedidos recentes."),
  o("dashboard", "dashboard-tasks", "Painel de tarefas", "Lista com filtros, progresso e conclusão por item."),
];
