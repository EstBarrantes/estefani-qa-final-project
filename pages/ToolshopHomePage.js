export class ToolshopHomePage {
  constructor(page) {
    this.page = page;
    this.homeLink = page.getByRole("link", {
      name: "Practice Software Testing - Toolshop",
      exact: true,
    });
    this.productCards = page.locator('a[data-test^="product-"]');
    this.searchInput = page.locator('[data-test="search-query"]');
    this.searchButton = page.locator('[data-test="search-submit"]');
    this.hammerCategory = page.getByRole("checkbox", { name: "Hammer", exact: true });
    this.emptyResult = page.getByText(/no products found|no se encontraron productos/i);
    this.languageButton = page.locator('[data-test="language-select"]');
    this.spanishOption = page.locator('[data-test="lang-es"]');
    this.cloudflareChallenge = page.getByRole("heading", {
      name: "Performing security verification",
      exact: true,
    });
  }

  isProductsResponse(response, pathname = "/products") {
    const url = new URL(response.url());
    return url.origin === "https://api.practicesoftwaretesting.com" && url.pathname === pathname;
  }

  waitForProductsResponse(pathname = "/products") {
    return this.page.waitForResponse((response) => this.isProductsResponse(response, pathname));
  }

  async open() {
    let productsResponse;
    const captureProductsResponse = (response) => {
      if (this.isProductsResponse(response)) productsResponse = response;
    };

    this.page.on("response", captureProductsResponse);
    try {
      await this.page.goto("https://practicesoftwaretesting.com/");
    } finally {
      this.page.off("response", captureProductsResponse);
    }

    if (await this.cloudflareChallenge.isVisible()) return null;
    return productsResponse ?? this.waitForProductsResponse();
  }

  async searchProduct(term) {
    await this.searchInput.fill(term);
    const [response] = await Promise.all([
      this.waitForProductsResponse("/products/search"),
      this.searchButton.click(),
    ]);
    return response;
  }

  async selectSpanish() {
    await this.languageButton.click();
    await this.spanishOption.click();
  }

  async filterHammerCategory() {
    const [response] = await Promise.all([
      this.waitForProductsResponse(),
      this.hammerCategory.check(),
    ]);
    return response;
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
