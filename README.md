# estefani-qa-final-project
Proyecto final curso QA

## Pruebas en GitHub Actions

El workflow `.github/workflows/ci.yml` ejecuta Newman y Playwright contra los sitios y las APIs públicas de TestYard y Toolshop. GitHub Actions publica los reportes y las evidencias en el artefacto `qa-test-reports`.

Configura `TESTYARD_SANDBOX_ID` como variable de repositorio y `TOOLSHOP_EMAIL` y `TOOLSHOP_PASSWORD` como secretos. Si Cloudflare impide que el navegador del pipeline llegue a Toolshop, las pruebas afectadas quedan como fallidas y la captura de Playwright permite confirmar el bloqueo.
