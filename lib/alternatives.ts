import { originals, type Original } from "@/originals";

const EQUIVALENT: Record<string, string> = {
  feature: "features", bento: "features", services: "features", service: "features", process: "features", integration: "features",
  cta: "hero", banner: "hero", "ecommerce-hero": "hero", about: "hero", download: "hero",
  testimonial: "testimonials", reviews: "testimonials", review: "testimonials",
  signup: "login", "sign-up": "login", auth: "login",
  "application-shell": "dashboard", "data-table": "dashboard", table: "dashboard", "chart-card": "dashboard", stats: "dashboard", sidebar: "dashboard",
  "navigation-menu": "navbar", "dropdown-menu": "navbar",
  accordion: "faq", form: "contact", input: "contact", textarea: "contact", field: "contact",
  newsletter: "footer", compare: "pricing", "pricing-card": "pricing",
};
const GENERAL = ["hero-split", "features-grid", "pricing-plans", "dashboard-overview"];

export function alternativesFor(category: string): { match: boolean; items: Original[] } {
  const target = EQUIVALENT[category] ?? category;
  const items = originals.filter((o) => o.category === target);
  return items.length ? { match: true, items } : { match: false, items: originals.filter((o) => GENERAL.includes(o.name)) };
}
