import { expect, test } from "@playwright/test";
import { originals } from "../originals";
import { mockRegistry } from "./helpers";

for (const { name } of originals) {
  test(`${name}: dois temas e três larguras`, async ({ page }) => {
    await mockRegistry(page);
    await page.goto(`./o/${name}`);
    for (const theme of ["Claro", "Escuro"]) {
      await page.getByRole("button", { name: theme }).click();
      for (const width of ["Celular", "Tablet", "Desktop"]) {
        await page.getByRole("button", { name: width }).click();
        const frame = page.locator('iframe[title^="Exemplo"]');
        await expect(frame).toHaveAttribute("data-status", "ok", { timeout: 15_000 });
        await expect(frame.contentFrame().locator("#root")).toContainText(/\S{3,}/);
        await expect(frame.contentFrame().locator("#root > *").first()).toBeVisible();
        const root = frame.contentFrame().locator("html");
        await expect.poll(() => root.evaluate((e) => e.scrollWidth - e.clientWidth)).toBeLessThanOrEqual(0);
        expect(await root.evaluate((e) => e.classList.contains("dark"))).toBe(theme === "Escuro");
      }
    }
  });
}
