export const TOOLSHOP_BASE_URL =
  process.env.TOOLSHOP_BASE_URL ?? "https://practicesoftwaretesting.com";

export const TOOLSHOP_API_BASE_URL =
  process.env.TOOLSHOP_API_BASE_URL ?? "https://api.practicesoftwaretesting.com";

export async function assertToolshopAccessible(page) {
  const challenge = page.getByRole("heading", {
    name: "Performing security verification",
  });

  if (await challenge.isVisible()) {
    throw new Error(
      "Cloudflare bloqueó el navegador automatizado antes de cargar Toolshop; " +
        "las funciones de la aplicación no pudieron evaluarse.",
    );
  }
}
