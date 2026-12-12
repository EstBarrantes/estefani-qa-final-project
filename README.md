# estefani-qa-final-project
Proyecto final curso QA

## Entornos de prueba en CI

Newman y Playwright API prueban las APIs públicas de TestYard y Toolshop. Las pruebas UI de TestYard usan su sitio público. Las pruebas UI de Toolshop usan una instancia aislada de Sprint 5 levantada con las [imágenes oficiales de Toolshop](https://github.com/testsmith-io/practice-software-testing), porque el sitio público presenta una verificación de Cloudflare al navegador automatizado de GitHub Actions. Esto permite validar las funciones de la aplicación sin marcar como exitosos escenarios que no se ejecutaron.

Para el workflow se necesita la variable de repositorio `TESTYARD_SANDBOX_ID` y los secretos `TOOLSHOP_EMAIL` y `TOOLSHOP_PASSWORD`. En una ejecución local, las pruebas UI de Toolshop siguen usando el sitio público por defecto. `TOOLSHOP_BASE_URL` y `TOOLSHOP_API_BASE_URL` permiten apuntarlas a otra instancia autorizada.
