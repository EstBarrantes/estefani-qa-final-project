import { test, expect } from "@playwright/test";
import { ToolshopHomePage } from "../../pages/ToolshopHomePage.js";
import { ToolshopLoginPage } from "../../pages/ToolshopLoginPage.js";

async function expectCatalogMatchesResponse(home, response) {
  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(Array.isArray(body.data)).toBe(true);
  expect(body.data.length).toBeGreaterThan(0);

  const expectedIds = body.data.map((product) => product.id).sort();
  await expect(home.productCards).toHaveCount(expectedIds.length);
  await expect.poll(() => home.productIds()).toEqual(expectedIds);
  await expect(home.emptyResult).toBeHidden();
  return body.data;
}

async function skipIfCloudflareChallenge(page) {
  const challenge = page.getByRole("heading", {
    name: "Performing security verification",
    exact: true,
  });
  if (await challenge.isVisible()) {
    test.skip(true, "Toolshop is presenting Cloudflare bot verification instead of the application.");
  }
}

//Abrir página principal
test("TS-UI-01 Abrir catálogo", async ({ page }) => {
  const home = new ToolshopHomePage(page);
  const response = await home.open();
  await skipIfCloudflareChallenge(page);
  await expect(home.homeLink).toBeVisible();
  const products = await expectCatalogMatchesResponse(home, response);
  console.log(`Catálogo: ${products.length} productos visibles.`);
});
//Buscar producto
test("TS-UI-02 Buscar producto", async ({ page }) => {
  const home = new ToolshopHomePage(page);
  await home.open();
  await skipIfCloudflareChallenge(page);
  const response = await home.searchProduct("Hammer");
  const products = await expectCatalogMatchesResponse(home, response);
  expect(products.every((product) => /hammer/i.test(product.name))).toBe(true);
  expect(
    (await home.productTexts()).every((name) => /hammer/i.test(name)),
  ).toBe(true);
  console.log(
    `Búsqueda Hammer: ${products.length} resultados: ${products.map((p) => p.name).join(", ")}`,
  );
});
//Filtrar por categoría
test("TS-UI-03 Filtrar por categoría", async ({ page }) => {
  const home = new ToolshopHomePage(page);
  await home.open();
  await skipIfCloudflareChallenge(page);
  await home.selectSpanish();
  const response = await home.filterHammerCategory();
  await expect(home.hammerCategory).toBeChecked();
  const products = await expectCatalogMatchesResponse(home, response);
  expect(products.every((product) => /hammer/i.test(product.name))).toBe(true);
  expect(
    (await home.productTexts()).every((name) => /hammer/i.test(name)),
  ).toBe(true);
  console.log(
    `Categoría Hammer: ${products.length} productos: ${products.map((p) => p.name).join(", ")}`,
  );
});
//Iniciar sesión correctamente
test("TS-UI-04 Iniciar sesión correctamente", async ({ page }) => {
  const email = process.env.TOOLSHOP_EMAIL;
  const password = process.env.TOOLSHOP_PASSWORD;
  if (!email || !password) {
    throw new Error("Define TOOLSHOP_EMAIL y TOOLSHOP_PASSWORD en el entorno de prueba.");
  }

  const login = new ToolshopLoginPage(page);
  await login.open();
  await skipIfCloudflareChallenge(page);
  await login.signIn(email, password);
  await expect(page).toHaveURL(/\/account$/);
  await expect(login.accountTitle).toHaveText("My account");
  await expect(login.accountMenu).toBeVisible();
  console.log(
    `Login válido: ${await login.accountTitle.innerText()}, menú ${await login.accountMenu.innerText()}.`,
  );
});
//Login con credenciales incorrectas;
test("TS-UI-05 Rechazar credenciales incorrectas", async ({ page }) => {
  const login = new ToolshopLoginPage(page);
  await login.open();
  await skipIfCloudflareChallenge(page);
  await login.signIn("cuenta-inexistente@example.test", "password-incorrecto");
  await expect(login.loginError).toHaveText("Invalid email or password");
  await expect(page).toHaveURL(/\/auth\/login$/);
  console.log(
    `Login inválido rechazado: ${await login.loginError.innerText()}`,
  );
});
