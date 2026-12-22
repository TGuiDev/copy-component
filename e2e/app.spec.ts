import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";
import { FREE, mockRegistry, preview } from "./helpers";

test.beforeEach(({ page }) => mockRegistry(page));
const clipboard = (page: import("@playwright/test").Page) => page.evaluate(() => navigator.clipboard.readText());

test("busca, exemplo interativo e os três formatos", async ({ page, context }) => {
  await page.goto("./");
  await page.getByRole("combobox").fill("Hero 1");
  await expect(page.getByRole("option").first()).toContainText("hero1");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/c\?name=hero1$/);

  const button = preview(page).getByRole("button", { name: "Contar" });
  await expect(page.locator("iframe[title^=Exemplo]")).toHaveAttribute("data-status", "ok");
  await button.click();
  await expect(button).toHaveText("Contar 1");
  await expect(preview(page).locator("section")).toHaveCSS("padding", "32px");
  await preview(page).getByText("sair").click();
  await expect(button).toBeVisible();

  await page.getByRole("button", { name: "Copiar", exact: true }).click();
  await expect(page.getByText("Código copiado")).toBeVisible();
  expect(await clipboard(page)).toBe(FREE);

  await page.getByRole("tab", { name: "JSX" }).click();
  await expect(page.getByRole("tabpanel")).toContainText("useState(0)");
  await page.getByRole("button", { name: "Copiar", exact: true }).click();
  await expect.poll(() => clipboard(page)).not.toContain("interface");

  await page.getByRole("tab", { name: "HTML" }).click();
  await expect(page.getByRole("tabpanel")).toContainText("<!doctype html>", { timeout: 20_000 });
  await page.getByRole("button", { name: "Copiar", exact: true }).click();
  await expect.poll(() => clipboard(page)).toContain("Contar 0");
  const waiting = page.waitForEvent("download");
  await page.getByRole("button", { name: "Baixar" }).click();
  const file = await waiting;
  expect(file.suggestedFilename()).toBe("hero1.html");
  const html = readFileSync((await file.path())!, "utf8");
  expect(html).not.toContain("<script");
  const alone = await context.newPage();
  await alone.setContent(html);
  await expect(alone.locator("section")).toHaveCSS("padding", "32px");
});

test("Pro: link e alternativas, nunca código", async ({ page }) => {
  await page.goto("./c?name=hero9");
  await expect(page.getByText("Este componente é Pro.")).toBeVisible();
  await expect(page.getByRole("link", { name: "Ver no Shadcnblocks" })).toHaveAttribute("href", "https://www.shadcnblocks.com/block/hero9");
  await expect(page.getByRole("link", { name: /Hero com cadastro/ })).toBeVisible();
  await expect(page.getByRole("link", { name: /Título hero1/ })).toBeVisible();
  expect(await page.content()).not.toContain("CODIGO_PAGO");
  await expect(page.getByRole("tab")).toHaveCount(0);
});

test("nome inexistente sugere próximos", async ({ page }) => {
  await page.goto("./c?name=hero777");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("hero777");
  await expect(page.getByRole("link", { name: /Título hero1/ })).toBeVisible();
});

test("limite atingido permite tentar de novo", async ({ page }) => {
  let blocked = true;
  await page.route("https://www.shadcnblocks.com/r/hero1.json", (r) =>
    blocked ? r.fulfill({ status: 429, json: {}, headers: { "access-control-allow-origin": "*" } }) : r.fallback());
  await page.goto("./c?name=hero1");
  await expect(page.getByText(/esse limite foi atingido/)).toBeVisible();
  blocked = false;
  await page.getByRole("button", { name: "Tentar de novo" }).click();
  await expect(page.getByRole("tab", { name: "TSX" })).toBeVisible();
});

for (const [name, message] of [["broken1", "quebrou"], ["package1", "pacote-raro"]]) {
  test(`${name}: prévia falha e o código continua`, async ({ page }) => {
    await page.goto(`./c?name=${name}`);
    await expect(page.getByText("O exemplo não pôde ser exibido")).toBeVisible();
    await expect(page.getByRole("status").filter({ hasText: message })).toBeVisible();
    await page.getByRole("tab", { name: "JSX" }).click();
    await expect(page.getByRole("tabpanel").locator("pre")).toBeVisible();
    await page.getByRole("tab", { name: "HTML" }).click();
    await expect(page.getByRole("tabpanel").getByRole("alert")).toContainText(message);
  });
}

test("a prévia não alcança a página", async ({ page }) => {
  await page.goto("./c?name=spy1");
  await expect(preview(page).getByText("isolado")).toBeVisible();
  // Aberta fora do iframe, a página da prévia não pode executar código recebido.
  await page.goto("./preview/index.html");
  await page.evaluate(() => postMessage({ type: "render", modules: { a: "document.title = 'executou'" }, entry: "a", dark: false }, "*"));
  await page.waitForTimeout(800);
  expect(await page.title()).toBe("Prévia");
});

test("celular: sem rolagem horizontal", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  for (const url of ["./", "./c?name=hero1", "./c?name=hero9", "./o/pricing-table"]) {
    await page.goto(url);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await page.waitForTimeout(400);
    expect(await page.evaluate(() => document.documentElement.scrollWidth), url).toBeLessThanOrEqual(375);
  }
});
