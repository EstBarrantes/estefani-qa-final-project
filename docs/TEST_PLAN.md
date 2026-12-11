# Plan de pruebas | estefani-qa-final-project

**Etapa:** Sección 6, Fase 2, paso 4 del Proyecto Final de QA Automation.  
**Estado:** Planificado. Los resultados esperados se verificarán al implementar y ejecutar las pruebas.

## Objetivo

Comprobar que los servicios REST y los flujos principales de TestYard y Toolshop funcionan según el contrato de sus APIs y el comportamiento esperado de sus interfaces. Ejecutar las suites localmente y en GitHub Actions, con reportes que permitan identificar qué pasó y qué falló.

## Aplicaciones y alcance

| Aplicación                                              | Interfaz web                                                                                                                  | API REST                                                                                                                     |
| ------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| TestYard                                                | Página principal, formularios, campos obligatorios, listas desplegables, carga dinámica, inicio de sesión y gestión de notas. | Disponibilidad de la API, gestión de usuarios, inicio y cierre de sesión, perfil, consulta de notas y catálogo de productos. |
| Toolshop (Practice Software Testing, versión principal) | Catálogo, búsqueda, filtros por categoría y marca, detalle de producto, carrito e inicio de sesión.                           | Productos y relacionados, búsqueda, categorías y subcategorías, marcas y autenticación.                                      |

Quedan fuera las pruebas de carga, los pagos reales, los despliegues y el uso de versiones con errores intencionales. Las operaciones de escritura de TestYard se limitan al sandbox propio. En Toolshop se usan datos de demostración y un carrito de prueba.

## Distribución del trabajo

| Entregable                         | Mínimo según la sección 3 del PDF |   Plan | Distribución                                                    |
| ---------------------------------- | --------------------------------: | -----: | --------------------------------------------------------------- |
| Postman y Newman                   |                                15 |     23 | 12 TestYard + 11 Toolshop                                       |
| Playwright API                     |                                10 |     24 | 14 TestYard + 10 Toolshop                                       |
| Playwright UI                      |                                10 |     16 | 7 TestYard + 9 Toolshop                                         |
| **Total de pruebas automatizadas** |                            **35** | **63** | **47 API + 16 UI**                                              |
| Workflow de GitHub Actions         |                                 1 |      1 | Ejecuta las tres suites y publica los reportes como artefactos. |
| Documentación                      |                                 2 |      2 | `docs/TEST_PLAN.md` y `README.md`.                              |

El [inventario.md](inventario.md) identifica los endpoints utilizados por Postman y los escenarios adicionales previstos para Playwright API. Postman cubre 6 rutas distintas de TestYard y 10 de Toolshop. El inventario vincula cada operación con los casos que la cubren. Cada ID representa una prueba en su suite. Varias comprobaciones dentro del mismo caso cuentan como una prueba. Las verificaciones del workflow y de la documentación se registran por separado.

## Herramientas, tipos de prueba y preparación

- **Postman y Newman:** diseñar la colección y ejecutar pruebas de contrato, datos y errores desde la terminal. Generar un reporte JUnit.
- **Playwright con JavaScript y Node.js:** probar servicios REST y flujos funcionales de navegador. Usar Page Object Model para las acciones y los selectores de UI. Generar un reporte HTML con trazas para los fallos.
- **Git y GitHub Actions:** versionar el proyecto, ejecutar las suites al hacer push a `main` o abrir o actualizar un pull request hacia `main`, y publicar evidencias.
- **Inventario previo:** confirmar método, ruta, parámetros, encabezados, cuerpo, códigos y esquema en la documentación vigente de cada API. Para UI, confirmar etiquetas, datos y comportamiento durante la exploración. Completar esas referencias antes de automatizar los casos.
- **Datos:** disponer de un identificador de sandbox para TestYard y de cuentas de demostración para los flujos que requieran sesión. Crear datos únicos de prueba y limpiar los registros propios. Pasar credenciales o tokens por variables de entorno o secretos de CI y excluirlos de reportes y archivos versionados.
- **Preparación de casos de API:** crear los usuarios y las notas que cada caso necesite en su propio sandbox y guardar los IDs devueltos. Usar el mismo sandbox al iniciar sesión y al crear o consultar notas. Contar las solicitudes de preparación y limpieza como pasos del caso que las usa.

## Criterios de aceptación y evidencia

| ID    | Se cumple cuando                                                                                                                                                                                                                    | Pruebas y evidencia                                                                                                                                           |
| ----- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| CA-01 | Newman ejecuta los 23 casos desde la terminal, cubre las operaciones seleccionadas para Postman y valida códigos HTTP y datos o errores según el contrato. El mínimo del PDF es de 15 casos, con 8 para TestYard y 7 para Toolshop. | `TY-01` a `TY-10`, `TY-12`, `TY-13` y `TS-01` a `TS-11`. Reporte JUnit con el resultado por caso.                                                             |
| CA-02 | Playwright API ejecuta los 24 casos previstos y y valida códigos HTTP, datos y respuestas de error. El mínimo del PDF es de 10 casos, con 5 por aplicación.                                                                         | `TY-API-01` a `TY-API-14` y `TS-API-01` a `TS-API-10`. Reporte HTML con el resultado por caso.                                                                |
| CA-03 | Playwright UI ejecuta al menos 10 casos y cubre los 5 escenarios base de cada aplicación. Los flujos verifican un resultado visible y usan Page Object Model. La meta de este plan es ejecutar los 16 casos.                        | Base: `TY-UI-01` a `TY-UI-05` y `TS-UI-01` a `TS-UI-05`. Adicionales: `TY-UI-06` a `TY-UI-07` y `TS-UI-06` a `TS-UI-09`. Reporte HTML y trazas de los fallos. |
| CA-04 | Un workflow se activa en push a `main` y pull request hacia `main`, ejecuta las tres suites e identifica los resultados. Publica los reportes generados incluso cuando una suite falla.                                             | Verificaciones `CI-01` a `CI-03`. Registros de Actions y artefactos descargables.                                                                             |
| CA-05 | El repositorio contiene el plan y un README que explica la instalación, configuración, ejecución y consulta de reportes y enlaza al workflow.                                                                                       | Revisión de `docs/TEST_PLAN.md` y `README.md` con los reportes de una ejecución.                                                                              |

## Pruebas con Postman y Newman | CA-01

| ID    | Prueba que debes realizar                                                          | Resultado esperado                                                                                    |
| ----- | ---------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| TY-01 | Consultar el listado de usuarios del sandbox.                                      | Respuesta exitosa con una colección que sigue el esquema documentado.                                 |
| TY-02 | Crear un usuario con datos válidos y únicos en el sandbox.                         | El usuario se crea y la respuesta devuelve su identificador y los datos esperados según el contrato.  |
| TY-03 | Consultar por ID un usuario de prueba creado como preparación.                     | La respuesta contiene el ID y los datos del usuario solicitado.                                       |
| TY-04 | Actualizar un campo de un usuario de prueba y volver a consultarlo.                | El cambio se guarda y el ID del usuario se conserva.                                                  |
| TY-05 | Eliminar un usuario creado para la prueba y consultar su ID.                       | La eliminación responde según el contrato y la consulta posterior indica que el usuario ya no existe. |
| TY-06 | Consultar un ID con formato válido que no exista en el sandbox.                    | La API devuelve el código y el error documentados para un recurso inexistente.                        |
| TY-07 | Intentar crear un usuario omitiendo un campo obligatorio.                          | La API rechaza la solicitud con el error de validación correspondiente.                               |
| TY-08 | Consultar el perfil protegido documentado sin enviar autenticación.                | La API devuelve el error de autenticación documentado.                                                |
| TY-09 | Consultar el estado de la API con `GET /api/health`.                               | `200` y `data.status` igual a `ok`.                                                                   |
| TY-10 | Iniciar sesión con una cuenta demo mediante `POST /api/auth/login`.                | `200` con `data.token` no vacío y `data.expiresInSeconds` mayor que cero.                             |
| TY-12 | Crear una nota propia mediante `POST /api/notes` con el token y sandbox de prueba. | `201` con el ID y el título de la nota en `data`. Guardar el ID para los casos siguientes.            |
| TY-13 | Consultar `GET /api/notes` con un token válido y la nota creada en TY-12.          | `200` con un arreglo `data` que contiene el ID de la nota.                                            |

| TS-01 | Consultar el catálogo de productos. | La respuesta es exitosa y la colección de productos coincide con el esquema documentado. |
| TS-02 | Consultar el detalle de un producto obtenido del catálogo. | El ID del detalle coincide con el solicitado y sus campos cumplen el contrato. |
| TS-03 | Consultar el listado de categorías. | La respuesta es exitosa y los elementos cumplen el esquema de categorías. |
| TS-04 | Consultar el listado de marcas. | La respuesta es exitosa y los elementos cumplen el esquema de marcas. |
| TS-05 | Buscar un término de un producto conocido del catálogo. | La búsqueda devuelve el producto esperado conforme al criterio documentado. |
| TS-06 | Enviar credenciales válidas de una cuenta demo. | La API devuelve el código de éxito y el token o dato de sesión definido en el contrato. |
| TS-07 | Enviar una combinación de credenciales de prueba inválida. | La API devuelve el error de autenticación documentado y no emite un token. |
| TS-08 | Consultar `GET /categories/tree`. | `200` con un arreglo de categorías que cumple `CategoryTreeResponse` e incluye la estructura de subcategorías. |
| TS-09 | Consultar `GET /categories/tree/{categoryId}` con un ID del árbol. | `200` con la categoría solicitada y la estructura de subcategorías del contrato. |
| TS-10 | Consultar `GET /brands/{brandId}` con un ID de la lista de marcas. | `200` con un objeto `BrandResponse` cuyo ID y nombre coinciden con la marca elegida. |
| TS-11 | Consultar `GET /products/{productId}/related` con un ID del catálogo. | `200` con un arreglo. Cada producto devuelto cumple el esquema `ProductResponse`. |

## Pruebas de API con Playwright | CA-02

| ID        | Prueba que debes realizar                                                                         | Resultado esperado                                                                                |
| --------- | ------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| TY-API-01 | Solicitar el listado de usuarios del sandbox.                                                     | Código de éxito y colección con la estructura documentada.                                        |
| TY-API-02 | Crear un usuario con datos únicos.                                                                | Código de creación, ID válido y valores esperados según el contrato.                              |
| TY-API-03 | Consultar un usuario de prueba por ID.                                                            | Código de éxito y coincidencia del ID y los campos enviados al crearlo.                           |
| TY-API-04 | Actualizar un campo de un usuario de prueba y consultarlo de nuevo.                               | Código de éxito y valor actualizado en la consulta posterior.                                     |
| TY-API-05 | Enviar datos sin un campo obligatorio al crear un usuario.                                        | Código de error y cuerpo de validación según el contrato.                                         |
| TY-API-06 | Consultar `GET /api/auth/profile` con un token de la cuenta demo del sandbox.                     | `200` con el perfil en `data` y el correo de la cuenta utilizada.                                 |
| TY-API-07 | Consultar `GET /api/health`.                                                                      | `200` con `success: true` y `data.status` igual a `ok`.                                           |
| TY-API-08 | Iniciar sesión en `POST /api/auth/login` con una cuenta demo.                                     | `200` con un token válido para consultar el perfil del mismo sandbox.                             |
| TY-API-09 | Enviar el token de una sesión de prueba a `POST /api/auth/logout` y volver a consultar el perfil. | `200` al cerrar sesión y `401` al consultar el perfil con ese token.                              |
| TY-API-10 | Crear una nota propia como preparación y listar `GET /api/notes` con su categoría.                | `200` y `data` contiene la nota creada. Las notas devueltas pertenecen a la categoría solicitada. |
| TY-API-11 | Consultar `GET /api/notes/{id}` con el ID de una nota propia creada para el caso.                 | `200` con el ID y el título guardados en `data`.                                                  |
| TY-API-12 | Consultar `GET /api/products` con una categoría del catálogo.                                     | `200` con un listado paginado que contiene productos de la categoría solicitada.                  |
| TY-API-13 | Consultar `GET /api/products/{id}` con un ID obtenido del listado.                                | `200` con el ID y el nombre del producto seleccionado en `data`.                                  |
| TY-API-14 | Eliminar un usuario propio creado para el caso con `DELETE /api/users/{id}`.                      | `204` sin cuerpo y `404` al consultar el usuario eliminado.                                       |
| TS-API-01 | Consultar productos.                                                                              | Código de éxito y esquema de los productos conforme a la documentación.                           |
| TS-API-02 | Consultar categorías.                                                                             | Código de éxito y elementos con la estructura de categoría.                                       |
| TS-API-03 | Consultar marcas.                                                                                 | Código de éxito y elementos con la estructura de marca.                                           |
| TS-API-04 | Consultar un producto específico usando un ID del catálogo.                                       | Código de éxito, ID coincidente y campos de detalle según el contrato.                            |
| TS-API-05 | Enviar credenciales de prueba inválidas al inicio de sesión.                                      | Código y cuerpo del error de autenticación documentado. La respuesta no incluye token.            |
| TS-API-06 | Buscar un producto conocido por nombre con `GET /products/search` y el parámetro `q`.             | `200` con resultados paginados en `data`, incluido el producto esperado.                          |
| TS-API-07 | Solicitar `GET /categories/tree`.                                                                 | `200` con un arreglo que cumple el esquema `CategoryTreeResponse`.                                |
| TS-API-08 | Consultar `GET /categories/tree/{categoryId}` con un ID obtenido del árbol.                       | `200` con el ID solicitado y la estructura de subcategorías.                                      |
| TS-API-09 | Consultar `GET /brands/{brandId}` con un ID obtenido de `/brands`.                                | `200` con el ID y el nombre de la marca seleccionada.                                             |
| TS-API-10 | Consultar `GET /products/{productId}/related` con un ID válido del catálogo.                      | `200` con un arreglo cuyos elementos cumplen el esquema `ProductResponse`.                        |

## Pruebas de interfaz con Playwright | CA-03

| ID       | Prueba que debes realizar                                                              | Resultado esperado                                                                  |
| -------- | -------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| TY-UI-01 | Abrir la página principal de TestYard.                                                 | Se muestra el encabezado principal y es visible el acceso a los ejercicios.         |
| TY-UI-02 | Completar y enviar un formulario con datos válidos.                                    | La interfaz presenta la confirmación o el resultado esperado del envío.             |
| TY-UI-03 | Intentar enviar el formulario con campos obligatorios vacíos.                          | Se muestra la validación esperada y se impide el envío.                             |
| TY-UI-04 | Seleccionar una opción de una lista desplegable.                                       | La opción elegida queda seleccionada.                                               |
| TY-UI-05 | Activar un ejercicio con contenido dinámico.                                           | El elemento esperado aparece cuando termina la carga.                               |
| TY-UI-06 | Iniciar sesión en el ejercicio de autenticación con los datos válidos de demostración. | Se muestra la confirmación de acceso o la vista autenticada del ejercicio.          |
| TY-UI-07 | Crear, editar y eliminar una nota propia en Notes App.                                 | La nota creada aparece, su contenido cambia al editarla y desaparece al eliminarla. |
| TS-UI-01 | Abrir la página principal de Toolshop.                                                 | Se muestra el catálogo con tarjetas de productos.                                   |
| TS-UI-02 | Buscar un término de un producto conocido.                                             | El listado muestra el producto esperado entre los resultados.                       |
| TS-UI-03 | Filtrar el catálogo por una categoría con productos conocidos.                         | La categoría queda seleccionada y el listado corresponde al filtro aplicado.        |
| TS-UI-04 | Iniciar sesión con una cuenta demo válida.                                             | Se abre la vista autenticada y aparece un indicador de sesión.                      |
| TS-UI-05 | Enviar credenciales de prueba inválidas en el formulario de login.                     | Aparece el mensaje de error y el usuario permanece sin sesión.                      |
| TS-UI-06 | Abrir el detalle de un producto desde el catálogo.                                     | El detalle muestra el nombre y el precio del producto seleccionado.                 |
| TS-UI-07 | Agregar un producto disponible al carrito y abrir el carrito.                          | El carrito contiene el producto seleccionado con cantidad uno.                      |
| TS-UI-08 | Quitar un producto de un carrito de prueba que contiene ese único artículo.            | La fila del producto desaparece y se muestra el carrito vacío.                      |
| TS-UI-09 | Filtrar el catálogo por una marca con productos conocidos.                             | La marca queda seleccionada y los resultados corresponden a esa marca.              |

## Verificación del workflow | CA-04

| ID    | Verificación                                                                        | Resultado esperado                                                                                                                  |
| ----- | ----------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| CI-01 | Revisar en Actions una ejecución iniciada por un push a `main`.                     | El workflow instala dependencias y navegador, ejecuta Newman, Playwright API y Playwright UI, y muestra el resultado de cada suite. |
| CI-02 | Revisar en Actions una ejecución iniciada por un pull request hacia `main`.         | El workflow se activa automáticamente, ejecuta las tres suites y publica sus resultados.                                            |
| CI-03 | Revisar una ejecución fallida o provocar un fallo controlado en una rama de prueba. | Actions marca el fallo, se puede identificar el caso fallido y los reportes que se generaron se pueden descargar.                   |

## Riesgos y limitaciones

| Riesgo                                                   | Cómo manejarlo                                                                                                                                                                              |
| -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Cambios de contrato o funcionalidad ausente.             | Actualizar el inventario con la fuente consultada. Si un caso no aplica, justificarlo y sustituirlo por otro del mismo módulo cuando sea posible para conservar la cobertura y los mínimos. |
| Entornos demo lentos o indisponibles.                    | Confirmar disponibilidad antes de ejecutar, esperar condiciones visibles en Playwright y registrar el bloqueo con evidencia.                                                                |
| Datos variables o registros de una ejecución anterior.   | Obtener IDs y productos de la ejecución, usar datos únicos, iniciar cada prueba de carrito con un estado conocido y limpiar los datos propios.                                              |
| Configuración de CI incompleta o credenciales expuestas. | Comprobar que el sandbox y los accesos demo estén configurados. Revisar que los archivos exportados y los artefactos no incluyan secretos.                                                  |

Al ejecutar, registrar el ID, el resultado observado, el estado y la evidencia. Marcar como aprobado cada caso que cumpla su resultado esperado. Si un caso queda bloqueado, registrar el motivo y la acción pendiente. La aceptación del proyecto requiere evidencia de los cinco criterios y del cumplimiento de los mínimos de cada módulo.
