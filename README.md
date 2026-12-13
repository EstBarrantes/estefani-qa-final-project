# estefani-qa-final-project
Proyecto final curso QA

## Entornos de prueba en CI

Newman y Playwright API prueban las APIs públicas de TestYard y Toolshop. Las pruebas UI de TestYard usan su sitio público. Las pruebas UI de Toolshop usan una instancia aislada de Sprint 5 en GitHub Actions, con la configuración de [Toolshop](https://github.com/testsmith-io/practice-software-testing) y una imagen oficial de Nginx para AMD64. Playwright ejecuta la suite de Toolshop cuando la interfaz está disponible y la API en `localhost:8091/products` devuelve HTTP 200 con productos. Si falla el arranque, el job falla y los diagnósticos de Docker se guardan en `qa-test-reports`.

Para el workflow se necesita la variable de repositorio `TESTYARD_SANDBOX_ID` y los secretos `TOOLSHOP_EMAIL` y `TOOLSHOP_PASSWORD`. En una ejecución local, las pruebas UI de Toolshop siguen usando el sitio público por defecto. `TOOLSHOP_BASE_URL` y `TOOLSHOP_API_BASE_URL` permiten apuntarlas a otra instancia autorizada.
