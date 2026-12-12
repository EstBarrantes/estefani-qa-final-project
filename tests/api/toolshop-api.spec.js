import { test, expect } from "@playwright/test";

const baseURL = "https://api.practicesoftwaretesting.com";
//Consultar productos.
test("Consultar productos", async ({ request }) => {
  const response = await request.get(`${baseURL}/products`);
  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(Array.isArray(body.data)).toBe(true);
  expect(body.data.length).toBeGreaterThan(0);
  expect(body.data[0]).toEqual(
    expect.objectContaining({
      id: expect.any(String),
      name: expect.any(String),
    }),
  );
});
//Consultar categorías.
test("Consultar categorías", async ({ request }) => {
  const response = await request.get(`${baseURL}/categories`);
  expect(response.status()).toBe(200);

  const categories = await response.json();
  expect(Array.isArray(categories)).toBe(true);
  expect(categories.length).toBeGreaterThan(0);
  expect(categories[0]).toEqual(
    expect.objectContaining({
      id: expect.any(String),
      name: expect.any(String),
    }),
  );
});
//Consultar marcas.
test("Consultar marcas", async ({ request }) => {
  const response = await request.get(`${baseURL}/brands`);
  expect(response.status()).toBe(200);

  const brands = await response.json();
  expect(Array.isArray(brands)).toBe(true);
  expect(brands.length).toBeGreaterThan(0);
  expect(brands[0]).toEqual(
    expect.objectContaining({
      id: expect.any(String),
      name: expect.any(String),
    }),
  );
});
//Consultar un producto específico.
test("Consultar un producto específico", async ({ request }) => {
  const catalogResponse = await request.get(`${baseURL}/products`);
  expect(catalogResponse.status()).toBe(200);
  const catalog = await catalogResponse.json();
  expect(catalog.data.length).toBeGreaterThan(0);
  const selected = catalog.data[0];

  const response = await request.get(`${baseURL}/products/${selected.id}`);
  expect(response.status()).toBe(200);
  const product = await response.json();
  expect(product.id).toBe(selected.id);
  expect(product.name).toBe(selected.name);
});
//Validar autenticación con credenciales incorrectas.
test("Rechazar credenciales incorrectas", async ({ request }) => {
  const response = await request.post(`${baseURL}/users/login`, {
    data: {
      email: "cuenta-inexistente@example.test",
      password: "password-incorrecto",
    },
  });
  expect(response.status()).toBe(401);
  const body = await response.json();
  expect(body).not.toHaveProperty("access_token");
});
