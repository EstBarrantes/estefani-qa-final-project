# estefani-qa-final-project
Proyecto final curso QA

## Pruebas en GitHub Actions

El workflow `.github/workflows/ci.yml` ejecuta Newman y Playwright contra los sitios y las APIs públicas de TestYard y Toolshop. GitHub Actions publica los reportes y las evidencias en el artefacto `qa-test-reports`.

Configura `TESTYARD_SANDBOX_ID` como variable de repositorio y `TOOLSHOP_EMAIL` y `TOOLSHOP_PASSWORD` como secretos. Si Cloudflare muestra su página de verificación antibots en las pruebas de navegador de Toolshop, esas pruebas se marcan como omitidas con un motivo claro; las pruebas de API y las demás pruebas de navegador continúan. La verificación no se elude.
