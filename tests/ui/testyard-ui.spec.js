import { test, expect } from "@playwright/test";
import { TestYardPage } from "../../pages/TestYardPage.js";
//Abrir página principal
test("TY-UI-01 Abrir página principal", async ({ page }) => {
  const testyard = new TestYardPage(page);
  await testyard.openHome();
  await expect(testyard.homeHeading).toBeVisible();
  console.log(`Página principal: ${await testyard.homeHeading.innerText()}`);
});
//Completar formulario
test("TY-UI-02 Completar formulario", async ({ page }) => {
  const testyard = new TestYardPage(page);
  await testyard.openForm();
  await testyard.submitValidForm();
  await expect(testyard.formSuccess).toBeVisible();
  await expect(testyard.submittedData).toContainText('"firstName": "QA"');
  await expect(testyard.submittedData).toContainText('"country": "Canada"');
  console.log(
    "Formulario enviado: nombre QA y país Canada visibles en el resultado.",
  );
});
//Validar formulario vacío
test("TY-UI-03 Validar formulario vacío", async ({ page }) => {
  const testyard = new TestYardPage(page);
  await testyard.openForm();
  await testyard.submitEmptyForm();
  await expect(testyard.formError).toBeVisible();
  await expect(testyard.firstNameError).toBeVisible();
  await expect(testyard.formSuccess).toBeHidden();
  console.log(
    `Formulario vacío rechazado: ${await testyard.formError.innerText()}`,
  );
});
//Interactuar con dropdown
test("TY-UI-04 Seleccionar opción del dropdown", async ({ page }) => {
  const testyard = new TestYardPage(page);
  await testyard.openDropdowns();
  await testyard.selectBanana();
  await expect(testyard.fruit).toHaveValue("banana");
  await expect(testyard.fruitSelection).toBeVisible();
  console.log(
    `Dropdown: opción seleccionada ${await testyard.fruit.inputValue()}.`,
  );
});
//Validar contenido dinámico
test("TY-UI-05 Esperar contenido dinámico", async ({ page }) => {
  const testyard = new TestYardPage(page);
  await testyard.openDynamicLoading();
  await expect(testyard.finishRendered).toHaveCount(0);
  await testyard.startRenderedExample();
  await expect(testyard.finishRendered).toBeVisible();
  await expect(testyard.finishRendered).toHaveText("Hello World!");
  console.log(
    `Contenido dinámico: ${await testyard.finishRendered.innerText()}`,
  );
});
