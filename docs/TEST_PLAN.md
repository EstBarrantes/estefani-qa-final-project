# Plan de pruebas

## Objetivo y alcance

Validar las respuestas de las APIs REST y los flujos web principales de TestYard y Toolshop. Ejecutar las pruebas localmente y en GitHub Actions.

| Aplicación | API REST                                                                                               | Interfaz web                                                                                                                            |
| ---------- | ------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------- |
| TestYard   | Usuarios, estado de la API, autenticación y notas. El plan también contempla el catálogo de productos. | Página principal, formularios, listas desplegables y carga dinámica. El plan también contempla inicio de sesión y gestión de notas.     |
| Toolshop   | Catálogo, búsqueda, categorías, marcas y autenticación.                                                | Catálogo, búsqueda, filtro por categoría e inicio de sesión. El plan también contempla detalle de producto, carrito y filtro por marca. |

## Herramientas y cobertura

| Herramienta      | Tipo de prueba                           | Mínimo | Implementadas | Meta del plan |
| ---------------- | ---------------------------------------- | -----: | ------------: | ------------: |
| Postman y Newman | API, contrato y errores                  |     15 |            23 |            23 |
| Playwright API   | API, datos y errores                     |     10 |            10 |            24 |
| Playwright UI    | Flujos funcionales con Page Object Model |     10 |            10 |            16 |
| **Total**        |                                          | **35** |        **43** |        **63** |

## Criterios de aceptación

- Newman ejecuta al menos 15 casos y registra el resultado de cada caso en JUnit.
- Playwright ejecuta al menos cinco casos de API y cinco de UI por aplicación. El reporte HTML muestra los resultados y las trazas o capturas disponibles.
- GitHub Actions ejecuta las tres suites con push a `main` y pull request hacia `main`. El registro permite identificar fallos y el artefacto reúne los reportes generados.
- El repositorio incluye el plan, el inventario, los casos y un README con instalación, configuración, ejecución y reportes.

## Riesgos y limitaciones

- **Servicios públicos.** La lentitud, los cambios de contrato y Cloudflare pueden afectar la ejecución. Registrar el motivo y consultar el reporte de la suite.
- **Datos de prueba.** Usar identificadores de la ejecución, datos únicos y el mismo sandbox para los pasos que dependen de él. Limpiar los registros propios al finalizar.
- **Accesos.** Configurar el sandbox y la cuenta demo antes de ejecutar. Guardar las credenciales en `.env` o en los secretos de CI.
