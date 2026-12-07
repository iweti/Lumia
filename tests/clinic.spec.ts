import { expect, test, type Page } from "@playwright/test";
import { randomUUID } from "node:crypto";

const origin = "http://127.0.0.1:3400";
const email = process.env.TEST_ADMIN_EMAIL;
const password = process.env.TEST_ADMIN_PASSWORD;
if (!email || !password)
  throw new Error(
    "Defina TEST_ADMIN_EMAIL e TEST_ADMIN_PASSWORD para um administrador de teste.",
  );

async function signIn(page: Page) {
  await page.goto("/admin/login");
  await page.getByLabel("E-mail").fill(email!);
  await page.getByLabel("Senha").fill(password!);
  await page.getByRole("button", { name: "Entrar" }).click();
  await expect(page).toHaveURL(/\/admin\/agenda/);
}

test("public portfolio, mobile navigation and WhatsApp", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: /Seu sorriso.*Nosso cuidado/ }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Falar no WhatsApp" }).first(),
  ).toHaveAttribute("href", "https://wa.me/5511999990000");
  await expect(
    page.getByRole("heading", { name: "Tratamentos", exact: true }),
  ).toBeVisible();
  const social = page.locator("#social");
  await expect(
    social.getByRole("heading", {
      name: "Conheça nossa rede social",
      exact: true,
    }),
  ).toBeVisible();
  await expect(
    social.getByRole("img", { name: "Logotipo da Lumia Odontologia" }),
  ).toBeVisible();
  await expect(
    social.getByRole("link", { name: "Ir para o Instagram" }),
  ).toHaveAttribute("href", "https://www.instagram.com/lumia_odonto/");
  expect(
    await social.evaluate((element) => element.nextElementSibling?.id),
  ).toBe("localizacao");
  const location = page.locator("#localizacao");
  await expect(
    location.getByRole("heading", { name: "Localização", exact: true }),
  ).toBeVisible();
  await expect(location.locator("iframe")).toHaveAttribute(
    "src",
    /maps\.google\.com\/maps\?q=/,
  );
  await expect(
    location.getByText("Avenida Othon Luiz Silveira"),
  ).toBeVisible();
  await expect(location.getByText("Sala 4 / Interfone 1")).toBeVisible();
  await expect(
    location.getByText("Jardim Rosa de França, Guarulhos - SP"),
  ).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    390,
  );

  const header = page.locator(".public-header");
  await expect(header).toHaveCSS("position", "sticky");
  await expect(header).not.toHaveClass(/is-scrolled/);
  await page.evaluate(() => window.scrollTo(0, 1));
  await expect(header).toHaveClass(/is-scrolled/);
  await page.evaluate(() => {
    const stickyHeader = document.querySelector<HTMLElement>(".public-header");
    const hero = document.querySelector<HTMLElement>(".hero");
    if (!stickyHeader || !hero) throw new Error("Missing header or hero.");
    const heroBottom = hero.getBoundingClientRect().bottom + window.scrollY;
    window.scrollTo(
      0,
      heroBottom - stickyHeader.getBoundingClientRect().height + 1,
    );
  });
  await expect(header).toHaveClass(/is-scrolled/);
  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(header).not.toHaveClass(/is-scrolled/);
});

test("agenda and mutations require a valid session; logout revokes it", async ({
  page,
  request,
}) => {
  await page.goto("/admin/agenda");
  await expect(page).toHaveURL(/\/admin\/login/);
  const call = await request.post("/api/appointments", {
    headers: { origin, accept: "application/json" },
    form: { day: "2084-04-09", operation: "create" },
  });
  expect(call.status()).toBe(401);
  await signIn(page);
  const cookie = (await page.context().cookies()).find(
    ({ name }) => name === "dentista_session",
  );
  expect(cookie?.httpOnly).toBe(true);
  const external = await page.request.post("/api/appointments", {
    headers: { origin: "https://example.com" },
    form: { day: "2084-04-09", operation: "create" },
  });
  expect(external.status()).toBe(403);
  await page.getByRole("button", { name: "Sair" }).click();
  await expect(page).toHaveURL(/\/admin\/login/);
  const oldSession = await request.post("/api/appointments", {
    headers: { origin, cookie: "dentista_session=" + cookie?.value },
    form: { day: "2084-04-09", operation: "create" },
  });
  expect(oldSession.status()).toBe(401);
});

test("invalid credentials and attempt limit", async ({ page }) => {
  const unknown = "test-" + randomUUID() + "@example.org";
  for (let index = 0; index < 6; index++) {
    await page.goto("/admin/login");
    await page.getByLabel("E-mail").fill(unknown);
    await page.getByLabel("Senha").fill("senha-invalida");
    await page.getByRole("button", { name: "Entrar" }).click();
    await expect(page.getByRole("main").getByRole("alert")).toHaveText(
      index < 5 ? /E-mail ou senha inválidos/ : /Muitas tentativas/,
    );
  }
});

test("create, reschedule and cancel from the agenda", async ({ page }) => {
  await signIn(page);
  await page.goto("/admin/agenda?dia=2084-06-12");
  const form = page.getByRole("region", { name: "Novo agendamento" });
  await form.getByLabel("Nome").fill("Pessoa de Teste");
  await form.getByLabel("Telefone").fill("11999990000");
  await form.getByLabel("Início").fill("09:00");
  await form.getByLabel("Fim").fill("09:30");
  await form.getByRole("button", { name: "Criar agendamento" }).click();
  await expect(page.getByRole("status")).toHaveText("Agendamento criado.");
  const entry = page
    .locator("article")
    .filter({ has: page.getByRole("heading", { name: "Pessoa de Teste" }) });
  await entry.getByText("Editar ou cancelar").click();
  await entry.getByLabel("Início").fill("10:00");
  await entry.getByLabel("Fim").fill("10:30");
  await entry.getByRole("button", { name: "Salvar alteração" }).click();
  await expect(entry.getByText("10:00 – 10:30")).toBeVisible();
  await entry.getByText("Editar ou cancelar").click();
  await entry.getByRole("button", { name: "Cancelar agendamento" }).click();
  await expect(entry.getByText("Cancelado", { exact: true })).toBeVisible();
});

test("concurrent overlaps are rejected and cancellation releases the interval", async ({
  page,
}) => {
  await signIn(page);
  const day = "2084-06-13";
  const book = (name: string, starts = "14:00", ends = "15:00") =>
    save({ day, name, starts, ends, operation: "create" });
  const save = (form: Record<string, string>) =>
    page.request.post("/api/appointments", {
      headers: { origin, accept: "application/json" },
      form,
    });
  const a = book("Reserva A");
  const b = book("Reserva B", "14:30", "15:30");
  expect(
    (await Promise.all([a, b])).map((response) => response.status()).sort(),
  ).toEqual([200, 409]);
  await page.goto("/admin/agenda?dia=" + day);
  await expect(page.getByText("Agendado", { exact: true })).toHaveCount(1);
  const id = await page
    .locator('article input[name="id"]')
    .first()
    .inputValue();
  expect((await save({ operation: "cancel", id, day })).status()).toBe(200);
  expect((await book("Reserva C")).status()).toBe(200);
  expect((await book("Reserva consecutiva", "15:00", "15:30")).status()).toBe(
    200,
  );
});
