import { expect, test, type Locator, type Page } from "@playwright/test";
import { randomUUID } from "node:crypto";
import { readFile } from "node:fs/promises";

const origin = "http://127.0.0.1:3400";
const email = process.env.TEST_ADMIN_EMAIL;
const password = process.env.TEST_ADMIN_PASSWORD;
type TransitionProbeWindow = Window & { routeTransitionCalls?: number };

if (!email || !password)
  throw new Error(
    "Defina TEST_ADMIN_EMAIL e TEST_ADMIN_PASSWORD para um administrador de teste.",
  );

test.beforeEach(async ({ context }) => {
  await context.route("https://maps.google.com/**", (route) =>
    route.fulfill({ contentType: "text/html", body: "" }),
  );
});

async function signIn(page: Page) {
  await page.goto("/admin/login");
  await page.getByLabel("E-mail").fill(email!);
  await page.getByLabel("Senha").fill(password!);
  await page.getByRole("button", { name: "Entrar" }).click();
  await expect(page).toHaveURL(origin + "/admin");
  await expect(page.getByRole("heading", { name: "Olá!" })).toBeVisible();
}

async function expectScrollReveal(target: Locator, animation: string) {
  await target.evaluate((element) =>
    element.scrollIntoView({ block: "center", behavior: "instant" }),
  );
  await expect(target).toHaveAttribute("data-revealed", "true");
  await expect(target).toHaveCSS("animation-name", animation);
}

test("public portfolio, mobile navigation and WhatsApp", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(
    page.getByRole("heading", {
      name: "Seu sorriso ainda mais bonito, saudável e confiante!",
    }),
  ).toBeVisible();
  const firstScreen = await page.evaluate(() => {
    const header = document.querySelector(".public-header");
    const hero = document.querySelector(".hero");
    if (!header || !hero) throw new Error("Missing header or hero.");
    return {
      viewportHeight: window.innerHeight,
      headerHeight: header.getBoundingClientRect().height,
      heroHeight: hero.getBoundingClientRect().height,
    };
  });
  expect(
    firstScreen.headerHeight + firstScreen.heroHeight,
  ).toBeGreaterThanOrEqual(firstScreen.viewportHeight - 1);
  expect(firstScreen.headerHeight + firstScreen.heroHeight).toBeLessThanOrEqual(
    firstScreen.viewportHeight + 1,
  );
  await expect(page.locator(".hero-copy")).toHaveCSS(
    "animation-name",
    "reveal-rise",
  );
  const scrollCue = page.locator(".hero-scroll");
  await expect(scrollCue).toHaveText("Conheça nossos tratamentos");
  await expect(scrollCue).not.toHaveAttribute("href");
  await expect(scrollCue).toHaveCSS("font-size", "16.8px");
  await expect(scrollCue.locator(".hero-scroll-arrow")).toHaveCSS(
    "height",
    "30px",
  );
  await expect(scrollCue.locator(".hero-scroll-arrow")).toHaveCSS(
    "animation-name",
    "hero-scroll-nudge",
  );
  const menuToggle = page.getByRole("button", { name: "Abrir menu" });
  await expect(menuToggle).toHaveCSS("color", "rgb(217, 160, 154)");
  await expect(
    page.getByRole("navigation", { name: "Navegação principal" }),
  ).toBeHidden();
  await menuToggle.click();
  await expect(
    page.getByRole("button", { name: "Fechar menu" }),
  ).toHaveAttribute("aria-expanded", "true");
  await expect(
    page
      .getByRole("navigation", { name: "Navegação principal" })
      .getByRole("link", { name: "Tratamentos" }),
  ).toBeVisible();
  const menuNavigation = page.getByRole("navigation", {
    name: "Navegação principal",
  });
  await expect(
    menuNavigation.getByRole("heading", { name: "Redes sociais" }),
  ).toBeVisible();
  await expect(
    menuNavigation.getByRole("link", {
      name: "Entrar em contato pelo WhatsApp",
    }),
  ).toHaveAttribute("href", "https://wa.me/5511999990000");
  const instagramLink = menuNavigation.getByRole("link", {
    name: "Acessar Instagram da Lumia",
  });
  await expect(instagramLink).toHaveAttribute(
    "href",
    "https://www.instagram.com/lumia_odonto/",
  );
  await expect(instagramLink).toHaveText("");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("button", { name: "Abrir menu" })).toBeFocused();
  const socialCard = page.locator(".social-card");
  await expect(socialCard).toHaveCSS("opacity", "0");
  await expect(
    page.getByRole("link", { name: "Falar no WhatsApp" }).first(),
  ).toHaveAttribute("href", "https://wa.me/5511999990000");
  await expect(
    page.getByRole("heading", {
      name: "Soluções completas para sua saúde e beleza.",
      exact: true,
    }),
  ).toBeVisible();
  await expect(
    page.getByText(/Conheça as áreas de cuidado da Lumia/),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Nossos tratamentos", exact: true }),
  ).toHaveCount(0);
  await expect(
    page.getByRole("link", { name: /Agendar avaliação pelo WhatsApp/ }),
  ).toHaveAttribute("href", "https://wa.me/5511999990000");
  const carousel = page.getByRole("region", {
    name: "Carrossel de tratamentos",
  });
  await expect(carousel.locator(".service-slide-count")).toHaveCount(0);
  const serviceWhatsapp = page.getByRole("link", {
    name: /Agendar avaliação pelo WhatsApp/,
  });
  const introBox = await page.locator(".service-intro").boundingBox();
  const carouselBox = await carousel.boundingBox();
  const whatsappBox = await serviceWhatsapp.boundingBox();
  if (!introBox || !carouselBox || !whatsappBox) {
    throw new Error("Missing treatment section layout.");
  }
  expect(introBox.y + introBox.height).toBeLessThan(carouselBox.y);
  expect(whatsappBox.y).toBeGreaterThan(carouselBox.y + carouselBox.height);
  expect(
    Math.abs(
      whatsappBox.x +
        whatsappBox.width / 2 -
        (carouselBox.x + carouselBox.width / 2),
    ),
  ).toBeLessThan(2);
  const carouselTrack = carousel.locator(".service-carousel-track:not([inert])");
  const serviceCards = carouselTrack.locator(".service-card");
  await expect(serviceCards).toHaveCount(1);
  await expect(serviceCards.first().locator(".service-art")).toHaveCSS(
    "min-height",
    "280px",
  );
  await expect(serviceCards.first().locator(".service-card-content")).toHaveCSS(
    "text-align",
    "center",
  );
  await expect(carouselTrack).toHaveCSS(
    "column-gap",
    "28px",
  );
  await expect(
    carousel.getByRole("button", { name: "Próximo tratamento" }),
  ).toHaveCSS("width", "48px");
  await expect(serviceWhatsapp).toHaveCSS("min-height", "58px");
  await expect(
    serviceCards.getByRole("heading", { name: "Estética Dental", exact: true }),
  ).toBeVisible();
  await expect(
    serviceCards.getByRole("heading", { name: "Implantes", exact: true }),
  ).toHaveCount(0);
  await page.waitForTimeout(5200);
  await expect(
    serviceCards.getByRole("heading", { name: "Estética Dental", exact: true }),
  ).toBeVisible();
  await expect(
    carousel.getByRole("button", { name: /pausar|retomar/i }),
  ).toHaveCount(0);
  const focusedTreatmentLink = serviceCards.first().getByRole("link", {
    name: "Ver tratamento",
  });
  await focusedTreatmentLink.focus();
  await expect(focusedTreatmentLink).toHaveCSS("opacity", "1");
  await expect(carouselTrack).not.toHaveAttribute("data-direction");
  for (const treatment of [
    "Implantes",
    "Restaurações Avançadas",
    "Cirurgias",
    "Endodontia",
    "Estética Facial",
    "Estética Dental",
  ]) {
    await expect(
      carousel.getByRole("button", { name: "Próximo tratamento" }),
    ).toBeEnabled();
    await carousel.getByRole("button", { name: "Próximo tratamento" }).click();
    await expect(carouselTrack).toHaveAttribute("data-direction", "next");
    await expect(carouselTrack).toHaveCSS(
      "animation-name",
      "treatment-pair-next",
    );
    const animationDuration = await carouselTrack.evaluate((track) =>
      Number.parseFloat(getComputedStyle(track).animationDuration),
    );
    expect(animationDuration).toBeGreaterThan(0);
    await expect(
      serviceCards.getByRole("heading", { name: treatment, exact: true }),
    ).toBeVisible();
  }
  await page.mouse.move(0, 0);
  await carousel.getByRole("button", { name: "Tratamento anterior" }).click();
  await expect(carouselTrack).toHaveAttribute("data-direction", "previous");
  await expect(carouselTrack).toHaveCSS(
    "animation-name",
    "treatment-pair-previous",
  );
  await expect(
    serviceCards.getByRole("heading", { name: "Endodontia", exact: true }),
  ).toHaveCount(0);
  await expect(
    serviceCards.getByRole("heading", { name: "Estética Facial", exact: true }),
  ).toBeVisible();
  await carousel.getByRole("button", { name: "Próximo tratamento" }).click();
  await expect(carousel.locator(".service-carousel-outgoing")).toHaveCount(0);
  const firstTreatmentCard = serviceCards.first();
  await expect(
    firstTreatmentCard.getByRole("heading", {
      name: "Estética Dental",
      exact: true,
    }),
  ).toBeVisible();
  await expect(firstTreatmentCard.locator(".service-art")).not.toContainText(
    /\d/,
  );
  await expect(firstTreatmentCard.locator("details")).toHaveCount(0);
  await expect(
    firstTreatmentCard.getByText(/Cuidados voltados à harmonia do sorriso/),
  ).toBeVisible();
  await expect(firstTreatmentCard.locator(".service-card-description")).toHaveText(
    "Cuidados voltados à harmonia do sorriso e à aparência dos dentes. As opções adequadas são definidas após avaliação profissional.",
  );
  const treatmentLink = firstTreatmentCard.getByRole("link", {
    name: "Ver tratamento",
  });
  await expect(treatmentLink).toHaveCSS("opacity", "0");
  await expect(treatmentLink).toHaveAttribute(
    "href",
    "/tratamentos/estetica-dental",
  );
  const measureCardLayout = () =>
    firstTreatmentCard.evaluate((card) => {
      const controls = card
        .closest(".service-carousel")
        ?.querySelector(".service-carousel-controls");
      const panel = card.querySelector(".service-card-content");
      if (!controls || !panel) {
        throw new Error("Missing carousel controls or treatment card content.");
      }
      const cardBox = card.getBoundingClientRect();
      const controlsBox = controls.getBoundingClientRect();
      const panelBox = panel.getBoundingClientRect();
      return {
        cardHeight: cardBox.height,
        controlsTop: controlsBox.top - cardBox.top,
        panelTop: panelBox.top - cardBox.top,
        panelBottomGap: panelBox.bottom - cardBox.bottom,
      };
    });
  const beforeHover = await measureCardLayout();
  await firstTreatmentCard.hover();
  await expect(treatmentLink).toHaveCSS("opacity", "1");
  const afterHover = await measureCardLayout();
  expect(afterHover.cardHeight).toBeCloseTo(beforeHover.cardHeight, 1);
  expect(Math.abs(afterHover.controlsTop - beforeHover.controlsTop)).toBeLessThan(
    1,
  );
  expect(afterHover.panelTop).toBeLessThan(beforeHover.panelTop);
  expect(Math.abs(afterHover.panelBottomGap)).toBeLessThan(2);
  const mobileOverflow = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
  }));
  expect(mobileOverflow.scrollWidth).toBe(mobileOverflow.clientWidth);
  await page.setViewportSize({ width: 320, height: 844 });
  const narrowMobileOverflow = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
  }));
  expect(narrowMobileOverflow.scrollWidth).toBe(
    narrowMobileOverflow.clientWidth,
  );
  await page.setViewportSize({ width: 820, height: 900 });
  await expect(serviceCards).toHaveCount(1);
  await page.setViewportSize({ width: 821, height: 900 });
  await expect(serviceCards).toHaveCount(2);
  await page.setViewportSize({ width: 1280, height: 900 });
  await expect(serviceCards).toHaveCount(2);
  await expect(
    serviceCards.getByRole("heading", { name: "Estética Dental", exact: true }),
  ).toBeVisible();
  await expect(
    serviceCards.getByRole("heading", { name: "Implantes", exact: true }),
  ).toBeVisible();
  await expect
    .poll(() =>
      carousel.evaluate((node) => {
        const track = node.querySelector(".service-carousel-track:not([inert])")!;
        const previous = node.querySelector(".carousel-previous")!;
        const next = node.querySelector(".carousel-next")!;
        const trackBox = track.getBoundingClientRect();
        return (
          previous.getBoundingClientRect().right <= trackBox.left &&
          next.getBoundingClientRect().left >= trackBox.right
        );
      }),
    )
    .toBe(true);
  const treatmentPage = await page.context().newPage();
  await treatmentPage.goto(origin + "/tratamentos/estetica-dental");
  await expect(
    treatmentPage.getByRole("heading", {
      name: "Estética Dental",
      exact: true,
    }),
  ).toBeVisible();
  await expect(
    treatmentPage.getByText(/Cuidados voltados à harmonia do sorriso/),
  ).toBeVisible();
  await expect(
    treatmentPage.getByRole("link", {
      name: /Agendar avaliação pelo WhatsApp/,
    }),
  ).toHaveAttribute("href", "https://wa.me/5511999990000");
  const missingTreatment = await treatmentPage.goto(
    origin + "/tratamentos/slug-inexistente",
  );
  expect(missingTreatment?.status()).toBe(404);
  await treatmentPage.close();
  const social = page.locator("#social");
  await expect(
    social.getByRole("heading", {
      name: "Acompanhe a Lumia no Instagram",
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
    location.getByRole("heading", { name: "Onde estamos", exact: true }),
  ).toBeVisible();
  await expect(location.locator("iframe")).toHaveAttribute(
    "src",
    /maps\.google\.com\/maps\?q=/,
  );
  await expect(location.getByText("Avenida Othon Luiz Silveira")).toBeVisible();
  await expect(location.getByText("Sala 4 / Interfone 1")).toBeVisible();
  await expect(
    location.getByText("Jardim Rosa de França, Guarulhos - SP"),
  ).toBeVisible();
  const { scrollWidth, clientWidth } = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
  }));
  expect(scrollWidth).toBe(clientWidth);

  const header = page.locator(".public-header");
  await expect(header).toHaveCSS("position", "sticky");
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await expect(header).not.toHaveClass(/is-scrolled/);
  await page.evaluate(() => window.scrollTo({ top: 1, behavior: "instant" }));
  await expect(header).toHaveClass(/is-scrolled/);
  await page.evaluate(() => {
    const stickyHeader = document.querySelector<HTMLElement>(".public-header");
    const hero = document.querySelector<HTMLElement>(".hero");
    if (!stickyHeader || !hero) throw new Error("Missing header or hero.");
    const heroBottom = hero.getBoundingClientRect().bottom + window.scrollY;
    window.scrollTo({
      top: heroBottom - stickyHeader.getBoundingClientRect().height + 1,
      behavior: "instant",
    });
  });
  await expect(header).toHaveClass(/is-scrolled/);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await expect(header).not.toHaveClass(/is-scrolled/);
  await expectScrollReveal(page.locator(".social-copy"), "reveal-from-left");
  await expectScrollReveal(socialCard, "reveal-wipe");
  await expectScrollReveal(location.locator("#location-title"), "reveal-scale");
  await expectScrollReveal(page.locator(".contact-row > div"), "reveal-blur-up");
  await expectScrollReveal(
    page.locator(".contact-row .button"),
    "reveal-from-right",
  );
  const footer = page.getByRole("contentinfo");
  await expect(footer).toHaveCSS(
    "view-transition-name",
    "public-footer",
  );
  await expect(footer).not.toHaveAttribute("data-reveal", /.+/);
  await expect(
    footer.getByRole("navigation", { name: "Tratamentos" }).getByRole("link"),
  ).toHaveCount(6);
  await expect(footer.getByRole("link", { name: /WhatsApp/ })).toHaveAttribute(
    "href",
    "https://wa.me/5511999990000",
  );
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(scrollCue).toHaveCSS("animation-name", "none");
  await expect(carouselTrack).toHaveCSS("animation-name", "none");
  await expect(socialCard).toHaveCSS("animation-duration", "0s");
});

test("public route navigation uses a view transition", async ({ page }) => {
  await page.addInitScript(() => {
    if (typeof document.startViewTransition !== "function") return;
    const original = document.startViewTransition.bind(document);
    const probe = window as TransitionProbeWindow;
    probe.routeTransitionCalls = 0;
    document.startViewTransition = (callbackOptions) => {
      probe.routeTransitionCalls = (probe.routeTransitionCalls ?? 0) + 1;
      return original(callbackOptions);
    };
  });
  await page.goto("/");
  const supportsViewTransitions = await page.evaluate(
    () => typeof document.startViewTransition === "function",
  );
  test.skip(
    !supportsViewTransitions,
    "Browser does not support View Transitions",
  );
  const transitionCalls = () =>
    page.evaluate(() => (window as TransitionProbeWindow).routeTransitionCalls);
  expect(await transitionCalls(), "View transition probe initialized").toBe(0);

  const treatmentCard = page
    .locator(".service-carousel-track:not([inert]) .service-card")
    .first();
  const treatmentLink = treatmentCard.getByRole("link", {
    name: "Ver tratamento",
  });
  const destination = await treatmentLink.getAttribute("href");
  expect(destination).toBeTruthy();
  await treatmentLink.focus();
  await expect(treatmentLink).toBeFocused();
  await treatmentLink.press("Enter");
  await expect(page).toHaveURL(origin + destination);
  await expect.poll(transitionCalls).toBeGreaterThan(0);
});

test("clinic gallery keeps the dots in sync with manual and automatic navigation", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.clock.install();
  await page.goto("/");

  const gallery = page.getByRole("region", { name: "Conheça nosso espaço" });
  const slide = gallery.locator(".space-gallery-photo");
  await expect(slide).toHaveAttribute("aria-live", "off");
  const dots = gallery
    .getByRole("group", { name: "Selecionar imagem" })
    .getByRole("button");
  await expect(dots).toHaveCount(2);

  await dots.last().click();
  await expect(dots.last()).toHaveAttribute("aria-current", "true");
  await page.clock.runFor(6000);
  await expect(dots.first()).toHaveAttribute("aria-current", "true");

  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(slide).toHaveAttribute("aria-live", "polite");
  await gallery.getByRole("button", { name: "Foto anterior" }).click();
  await expect(dots.last()).toHaveAttribute("aria-current", "true");
  await page.clock.runFor(6000);
  await expect(dots.last()).toHaveAttribute("aria-current", "true");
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
  await page.getByRole("link", { name: "Visualizar agenda" }).click();
  await expect(page.getByRole("heading", { name: "Visualizar agenda" })).toBeVisible();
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
  await page.getByRole("link", { name: "Realizar agendamento" }).click();
  const form = page.getByRole("region", { name: "Novo agendamento" });
  await form.getByLabel("Data").fill("2084-06-12");
  await form.getByLabel("Nome").fill("Pessoa de Teste");
  await form.getByLabel("Telefone").fill("11999990000");
  await form.getByLabel("Início").fill("09:00");
  await form.getByLabel("Fim").fill("09:30");
  await form.getByRole("button", { name: "Criar agendamento" }).click();
  await expect(page.getByRole("status")).toHaveText("Agendamento criado.");
  const entry = page
    .locator("article")
    .filter({ has: page.getByRole("heading", { name: "Pessoa de Teste" }) });
  const selectedDay = page.getByRole("link", {
    name: /12 de junho de 2084, 1 agendamento$/,
  });
  await expect(selectedDay).toHaveAttribute("aria-expanded", "true");
  await expect(entry.getByText("11999990000")).toBeVisible();
  await selectedDay.click();
  await expect(entry).toHaveCount(0);
  await page.getByRole("link", { name: "Próximo mês" }).click();
  await expect(
    page.getByRole("heading", { name: "julho de 2084" }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Mês anterior" }).click();
  await selectedDay.click();
  await entry.getByText("Editar ou cancelar").click();
  await entry.getByLabel("Início").fill("10:00");
  await entry.getByLabel("Fim").fill("10:30");
  await entry.getByRole("button", { name: "Salvar alteração" }).click();
  await expect(entry.getByText("10:00 – 10:30")).toBeVisible();
  await entry.getByText("Editar ou cancelar").click();
  await entry.getByRole("button", { name: "Cancelar agendamento" }).click();
  await expect(entry.getByText("Cancelado", { exact: true })).toBeVisible();
  await expect(
    page.getByRole("link", { name: /12 de junho de 2084, 0 agendamentos$/ }),
  ).toHaveAttribute("aria-expanded", "true");
});

test("documents can be added, previewed and removed by an administrator", async ({
  page,
  request,
}) => {
  await page.goto("/admin/documentos");
  await expect(page).toHaveURL(origin + "/admin/login");
  await signIn(page);
  await page.getByRole("link", { name: "Documentos" }).click();

  const contents = await readFile("public/instagram-lumia.png");
  const name = "Formulário de teste.png";
  await page.getByLabel("Arquivo", { exact: true }).setInputFiles({
    name,
    mimeType: "image/png",
    buffer: contents,
  });
  await page.getByRole("button", { name: "Adicionar arquivo" }).click();
  await expect(page.getByRole("status")).toHaveText("Arquivo adicionado.");
  const preview = page.getByRole("img", { name: "Prévia de " + name });
  await expect
    .poll(() =>
      preview.evaluate((image: HTMLImageElement) => image.naturalWidth),
    )
    .toBeGreaterThan(0);

  const print = page.getByRole("link", { name: "Abrir para imprimir" });
  const filePath = (await print.getAttribute("href"))!;
  await expect(print).toHaveAttribute("target", "_blank");
  const file = await page.request.get(filePath);
  expect(file.headers()["content-type"]).toBe("image/png");
  expect(file.headers()["content-disposition"]).toMatch(/^inline;/);
  expect(await file.body()).toEqual(contents);
  expect((await request.get(filePath)).status()).toBe(401);

  await page.getByText("Remover arquivo", { exact: true }).click();
  await page.getByRole("button", { name: "Confirmar remoção" }).click();
  await expect(page.getByRole("status")).toHaveText("Arquivo removido.");
  expect((await page.request.get(filePath)).status()).toBe(404);

  const sample = await page.context().newPage();
  await sample.setContent("<p>Documento de teste</p>");
  const pdf = await sample.pdf();
  await sample.close();
  await page.getByLabel("Arquivo", { exact: true }).setInputFiles({
    name: "Modelo.pdf",
    mimeType: "application/pdf",
    buffer: pdf,
  });
  await page.getByRole("button", { name: "Adicionar arquivo" }).click();
  const pdfPreview = page.getByTitle("Prévia de Modelo.pdf");
  await expect(pdfPreview).toBeVisible();
  const pdfPath = (await pdfPreview.getAttribute("src"))!;
  const pdfResponse = await page.request.get(pdfPath);
  expect(pdfResponse.headers()["content-type"]).toBe("application/pdf");
  expect(await pdfResponse.body()).toEqual(pdf);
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
