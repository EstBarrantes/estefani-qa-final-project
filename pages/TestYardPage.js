export class TestYardPage {
  constructor(page) {
    this.page = page;
    this.homeHeading = page.getByRole("heading", {
      name: "Free QA practice website for test automation",
    });
    this.firstName = page.locator("#firstName");
    this.email = page.locator("#email");
    this.phone = page.locator("#phone");
    this.password = page.locator("#password");
    this.age = page.locator("#age");
    this.genderFemale = page.getByTestId("gender-female");
    this.country = page.getByTestId("country");
    this.formSubmit = page.getByTestId("submit");
    this.formSuccess = page.getByText("Thanks! Your form was submitted successfully.");
    this.formError = page.getByText("Please fix 7 errors and try again.");
    this.firstNameError = page.getByText("First name must be at least 2 characters");
    this.submittedData = page.locator("main pre");
    this.fruit = page.getByTestId("fruit");
    this.fruitSelection = page.getByText("Selected: banana");
    this.startRendered = page.getByTestId("start-rendered");
    this.finishRendered = page.getByTestId("finish-rendered");
  }

  async openHome() {
    await this.page.goto("https://testyard.onrender.com/");
  }

  async openForm() {
    await this.page.goto("https://testyard.onrender.com/practice/inputs");
  }

  async submitValidForm() {
    await this.firstName.fill("QA");
    await this.email.fill("qa@example.com");
    await this.phone.fill("1234567890");
    await this.password.fill("Password123");
    await this.age.fill("25");
    await this.genderFemale.check();
    await this.country.selectOption("Canada");
    await this.formSubmit.click();
  }

  async submitEmptyForm() {
    await this.formSubmit.click();
  }

  async openDropdowns() {
    await this.page.goto("https://testyard.onrender.com/practice/dropdowns");
  }

  async selectBanana() {
    await this.fruit.selectOption("banana");
  }

  async openDynamicLoading() {
    await this.page.goto("https://testyard.onrender.com/practice/dynamic-loading");
  }

  async startRenderedExample() {
    await this.startRendered.click();
  }
}
