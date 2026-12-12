import { randomUUID } from "node:crypto";
import { test, expect } from "@playwright/test";

const baseURL = "https://testyard.onrender.com/api";

function sandboxHeaders() {
  const sandboxId = process.env.TESTYARD_SANDBOX_ID;
  if (!sandboxId) {
    throw new Error(
      "Define TESTYARD_SANDBOX_ID antes de ejecutar estas pruebas.",
    );
  }
  return { "X-Sandbox": sandboxId };
}

async function createUser(request, headers) {
  const user = {
    name: `QA Playwright ${randomUUID()}`,
    job: "QA Tester",
    email: `qa-${randomUUID()}@example.com`,
  };
  const response = await request.post(`${baseURL}/users`, {
    headers,
    data: user,
  });
  expect(response.status()).toBe(201);

  const body = await response.json();
  expect(body.success).toBe(true);
  expect(body.data.id).toBeTruthy();
  expect(body.data.name).toBe(user.name);
  expect(body.data.job).toBe(user.job);
  return { id: body.data.id, user, body };
}
//Consultar usuarios
test("Consultar usuarios", async ({ request }) => {
  const response = await request.get(`${baseURL}/users`, {
    headers: sandboxHeaders(),
  });
  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(body.success).toBe(true);
  expect(Array.isArray(body.data)).toBe(true);
  expect(body.page).toEqual(expect.any(Number));
  expect(body.per_page).toEqual(expect.any(Number));
  expect(body.total).toEqual(expect.any(Number));
  expect(body.total_pages).toEqual(expect.any(Number));
});
//Crear un usuario
test("Crear un usuario", async ({ request }) => {
  const headers = sandboxHeaders();
  const { user, body } = await createUser(request, headers);
  expect(body.data.email).toBe(user.email);
});
//Consultar un usuario específico.
test("Consultar un usuario específico", async ({ request }) => {
  const headers = sandboxHeaders();
  const { id, user } = await createUser(request, headers);
  const response = await request.get(`${baseURL}/users/${id}`, { headers });
  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(body.success).toBe(true);
  expect(body.data.id).toBe(id);
  expect(body.data.name).toBe(user.name);
  expect(body.data.job).toBe(user.job);
});
//Actualizar un usuario.
test("Actualizar un usuario", async ({ request }) => {
  const headers = sandboxHeaders();
  const { id, user } = await createUser(request, headers);
  const job = "Senior QA Tester";
  const update = await request.patch(`${baseURL}/users/${id}`, {
    headers,
    data: { job },
  });
  expect(update.status()).toBe(200);
  const updatedBody = await update.json();
  expect(updatedBody.success).toBe(true);
  expect(updatedBody.data.id).toBe(id);
  expect(updatedBody.data.job).toBe(job);

  const readBack = await request.get(`${baseURL}/users/${id}`, { headers });
  expect(readBack.status()).toBe(200);
  const readBackBody = await readBack.json();
  expect(readBackBody.data.id).toBe(id);
  expect(readBackBody.data.name).toBe(user.name);
  expect(readBackBody.data.job).toBe(job);
});
// Validar una respuesta de error.
test("Rechazar un usuario sin nombre", async ({ request }) => {
  const response = await request.post(`${baseURL}/users`, {
    headers: sandboxHeaders(),
    data: { job: "QA Tester" },
  });
  expect(response.status()).toBe(400);

  const body = await response.json();
  expect(body.success).toBe(false);
  expect(Array.isArray(body.errors)).toBe(true);
  expect(body.errors).toEqual(
    expect.arrayContaining([expect.objectContaining({ field: "name" })]),
  );
});
