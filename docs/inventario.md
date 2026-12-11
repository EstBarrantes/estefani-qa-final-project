# Inventario de endpoints

**Proyecto:** `estefani-qa-final-project`  
**Etapa:** Fase 2, paso 3. Exploración y análisis de las aplicaciones.

El inventario recoge los endpoints de las solicitudes de TestYard creadas en Postman y los endpoints de Toolshop incluidos en el plan. Los escenarios de Playwright API se detallan en [TEST_PLAN.md](TEST_PLAN.md). Cada fila representa una combinación de método y ruta.

| Aplicación | Rutas distintas | Operaciones por método y ruta |
| ---------- | --------------: | ----------------------------: |
| TestYard   |               6 |                            10 |
| Toolshop   |              10 |                            10 |

## URLs base y documentación

- **TestYard:** `https://testyard.onrender.com`. Las rutas de la tabla ya incluyen `/api`. Usar `X-Sandbox` con el identificador del sandbox propio. [Referencia oficial](https://testyard.onrender.com/practice/api-docs) · [Código que define las rutas y genera el contrato OpenAPI](https://github.com/Pranavchvn7/testyard/blob/main/api/core.js)
- **Toolshop (versión principal):** `https://api.practicesoftwaretesting.com`. [Swagger UI](https://api.practicesoftwaretesting.com/api/documentation) · [Contrato OpenAPI](https://api.practicesoftwaretesting.com/docs?api-docs.json=)

## Endpoints seleccionados

| Aplicación | Método   | Endpoint            | Descripción                                                                                                                |
| ---------- | -------- | ------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| TestYard   | `GET`    | `/api/users`        | Consultar el listado paginado de usuarios del sandbox.                                                                     |
| TestYard   | `POST`   | `/api/users`        | Crear un usuario de prueba y validar los campos obligatorios.                                                              |
| TestYard   | `GET`    | `/api/users/{id}`   | Consultar un usuario por su ID y comprobar la respuesta para un ID inexistente.                                            |
| TestYard   | `PATCH`  | `/api/users/{id}`   | Actualizar un campo del usuario de prueba.                                                                                 |
| TestYard   | `DELETE` | `/api/users/{id}`   | Eliminar un usuario creado para la prueba.                                                                                 |
| TestYard   | `GET`    | `/api/auth/profile` | Consultar el perfil de la sesión. Los casos comprueban el perfil con una sesión válida y el rechazo sin una sesión válida. |
| TestYard   | `GET`    | `/api/health`       | Comprobar que la API está disponible.                                                                                      |
| TestYard   | `POST`   | `/api/auth/login`   | Iniciar sesión en el sandbox con una cuenta de demostración.                                                               |
| TestYard   | `GET`    | `/api/notes`        | Listar las notas de la cuenta de prueba.                                                                                   |
| TestYard   | `POST`   | `/api/notes`        | Crear una nota propia de prueba.                                                                                           |

| Toolshop | `GET` | `/products` | Consultar el catálogo paginado de productos. |
| Toolshop | `GET` | `/products/{productId}` | Consultar el detalle de un producto del catálogo. |
| Toolshop | `GET` | `/categories` | Consultar la lista de categorías. |
| Toolshop | `GET` | `/brands` | Consultar la lista de marcas. |
| Toolshop | `GET` | `/products/search` | Buscar productos por nombre con el parámetro `q`. |
| Toolshop | `POST` | `/users/login` | Iniciar sesión con una cuenta de demostración y comprobar el rechazo de credenciales inválidas. |
| Toolshop | `GET` | `/categories/tree` | Consultar las categorías junto con sus subcategorías. |
| Toolshop | `GET` | `/categories/tree/{categoryId}` | Consultar una categoría específica y sus subcategorías. |
| Toolshop | `GET` | `/brands/{brandId}` | Consultar el detalle de una marca. |
| Toolshop | `GET` | `/products/{productId}/related` | Consultar los productos relacionados con un artículo del catálogo. |

## Datos de entrada, respuestas y casos del plan

Los códigos y campos de esta sección corresponden a los escenarios seleccionados. Para los cuerpos JSON, enviar `Content-Type: application/json`.

### TestYard

| Operación                | Entrada                                                                                                                                                            | Respuesta esperada                                                                                               | Casos del plan                                                            |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| `GET /api/users`         | Parámetros opcionales `page`, `per_page` y `q`. La búsqueda aplica a nombre y puesto.                                                                              | `200` con `data` y los campos de paginación `page`, `per_page`, `total` y `total_pages`.                         | `TY-01`, `TY-API-01`                                                      |
| `POST /api/users`        | JSON con `name` y `job` obligatorios y `email` opcional. Para el caso negativo, omitir `name`.                                                                     | `201` con el usuario en `data` y su ID en `data.id`. Si falta un campo requerido, `400` con un arreglo `errors`. | `TY-02`, `TY-07`, `TY-API-02`, `TY-API-05`                                |
| `GET /api/users/{id}`    | `id` numérico en la ruta. Usar el ID devuelto al crear el usuario para el caso positivo.                                                                           | `200` con el usuario en `data` o `404` si el ID no existe.                                                       | `TY-03`, `TY-04`, `TY-05`, `TY-06`, `TY-API-03`, `TY-API-04`, `TY-API-14` |
| `PATCH /api/users/{id}`  | `id` numérico y JSON con el campo que cambia, por ejemplo, `job`.                                                                                                  | `200` con el usuario actualizado en `data`. Confirmar el cambio con una consulta posterior.                      | `TY-04`, `TY-API-04`                                                      |
| `DELETE /api/users/{id}` | `id` numérico del usuario de prueba.                                                                                                                               | `204` sin cuerpo. La consulta posterior del mismo ID devuelve `404`.                                             | `TY-05`, `TY-API-14`                                                      |
| `GET /api/auth/profile`  | Para consultar un perfil activo, enviar `Authorization: Bearer <token>`. En los casos negativos, omitir el encabezado o usar el token de la sesión recién cerrada. | `200` con el perfil de la cuenta en `data`, o `401` con `success: false` si falta una sesión válida.             | `TY-08`, `TY-API-06`, `TY-API-08`                                         |
| `GET /api/health`        | Sin cuerpo ni parámetros.                                                                                                                                          | `200` con `data.status` igual a `ok`.                                                                            | `TY-09`, `TY-API-07`                                                      |
| `POST /api/auth/login`   | JSON con `email` y `password` de una cuenta de demostración.                                                                                                       | `200` con `data.token` y `data.expiresInSeconds`.                                                                | `TY-10`, `TY-API-08`                                                      |
| `GET /api/notes`         | Token de la cuenta de prueba. Filtros opcionales `category` y `completed`.                                                                                         | `200` con las notas de la cuenta en `data`.                                                                      | `TY-13`, `TY-API-10`                                                      |
| `POST /api/notes`        | Token de la cuenta y JSON con `title`, `description` y `category`.                                                                                                 | `201` con el ID y título de la nota en `data`.                                                                   | `TY-12`; preparación para `TY-API-10` y `TY-API-11`                       |

En Postman, ejecutar TY-10 para obtener un token del mismo sandbox antes de TY-12. TY-12 crea la nota y guarda su ID; TY-13 consulta la lista y comprueba que incluya la nota.

### Toolshop

| Operación                           | Entrada                                                                                                              | Respuesta esperada                                                                                                             | Casos del plan                |
| ----------------------------------- | -------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ | ----------------------------- |
| `GET /products`                     | Para el listado, se puede usar `page`. Swagger también documenta filtros opcionales como `by_brand` y `by_category`. | `200` con una respuesta paginada y productos en `data`.                                                                        | `TS-01`, `TS-API-01`          |
| `GET /products/{productId}`         | `productId` en la ruta, tomado de un producto del catálogo.                                                          | `200` con un objeto `ProductResponse`. El `id` coincide con el solicitado.                                                     | `TS-02`, `TS-API-04`          |
| `GET /categories`                   | Sin cuerpo ni parámetros obligatorios.                                                                               | `200` con un arreglo de objetos `CategoryResponse`.                                                                            | `TS-03`, `TS-API-02`          |
| `GET /brands`                       | Sin cuerpo ni parámetros obligatorios.                                                                               | `200` con un arreglo de objetos `BrandResponse`.                                                                               | `TS-04`, `TS-API-03`          |
| `GET /products/search`              | `q` obligatorio en la consulta y `page` opcional. Usar un término que aparezca en el nombre de un producto conocido. | `200` con resultados paginados en `data` que correspondan al término buscado.                                                  | `TS-05`, `TS-API-06`          |
| `POST /users/login`                 | JSON con `email` y `password`. Usar datos de demostración para el caso válido.                                       | `200` con `access_token`, `token_type` y `expires_in` para credenciales válidas. `401` para el caso de credenciales inválidas. | `TS-06`, `TS-07`, `TS-API-05` |
| `GET /categories/tree`              | `by_category_slug` opcional para filtrar por el slug de la categoría padre.                                          | `200` con un arreglo de objetos `CategoryTreeResponse`.                                                                        | `TS-08`, `TS-API-07`          |
| `GET /categories/tree/{categoryId}` | `categoryId` obtenido de la lista de categorías.                                                                     | `200` con un objeto `CategoryTreeResponse`.                                                                                    | `TS-09`, `TS-API-08`          |
| `GET /brands/{brandId}`             | `brandId` obtenido de la lista de marcas.                                                                            | `200` con un objeto `BrandResponse`.                                                                                           | `TS-10`, `TS-API-09`          |
| `GET /products/{productId}/related` | `productId` obtenido del catálogo.                                                                                   | `200` con un arreglo de objetos `ProductResponse`.                                                                             | `TS-11`, `TS-API-10`          |

La revisión se hizo contra la documentación y el código fuente de referencia. Las respuestas se comprobarán al ejecutar los casos en Newman y Playwright.
