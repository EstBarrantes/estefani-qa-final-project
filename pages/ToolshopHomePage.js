import {
  TOOLSHOP_BASE_URL,
  TOOLSHOP_API_BASE_URL,
  assertToolshopAccessible,
} from "./toolshopAccess.js";

export class ToolshopHomePage {
  constructor(page) {
    this.page = page;
    this.catalogHeading = page.getByRole("heading", {
      name: "Practice Software Testing - Toolshop",
    });
    this.productCards = page.locator('a[data-test^="product-"]');
    this.searchInput = page.locator('[data-test="search-query"]');
    this.searchButton = page.locator('[data-test="search-submit"]');
    this.hammerCategory = page.getByRole("checkbox", { name: "Hammer", exact: true });
    this.emptyResult = page.getByText(/no products found|no se encontraron productos/i);
    this.languageButton = page.locator('[data-test="language-select"]');
    this.spanishOption = page.locator('[data-test="lang-es"]');
  }

  waitForProductsResponse(pathname = "/products") {
    const expected = new URL(pathname, TOOLSHOP_API_BASE_URL);
    return this.page.waitForResponse((response) => {
      const url = new URL(response.url());
      return url.origin === expected.origin && url.pathname === expected.pathname;
    });
  }

  async open() {
    const responsePromise = this.waitForProductsResponse();
    void responsePromise.catch(() => {});
    await this.page.goto(TOOLSHOP_BASE_URL);
    await assertToolshopAccessible(this.page);
    try {
      return await responsePromise;
    } catch (error) {
      await assertToolshopAccessible(this.page);
      throw error;
    }
  }

  async searchProduct(term) {
    await this.searchInput.fill(term);
    const responsePromise = this.waitForProductsResponse("/products/search");
    await this.searchButton.click();
    return responsePromise;
  }

  async selectSpanish() {
    await this.languageButton.click();
    await this.spanishOption.click();
  }

  async filterHammerCategory() {
    const responsePromise = this.waitForProductsResponse();
    await this.hammerCategory.check();
    return responsePromise;
  }

  async productTexts() {
    return this.productCards.allTextContents();
  }

  async productIds() {
    return this.productCards.evaluateAll((cards) =>
      cards.map((card) => card.getAttribute("data-test")?.replace(/^product-/, "")).sort(),
    );
  }
}
