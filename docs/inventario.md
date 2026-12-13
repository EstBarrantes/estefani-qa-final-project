# Inventario de endpoints

## Operaciones utilizadas

| Aplicación | Método | Endpoint                        | Descripción                                             |
| ---------- | ------ | ------------------------------- | ------------------------------------------------------- |
| TestYard   | GET    | `/api/users`                    | Listar usuarios del sandbox.                            |
| TestYard   | POST   | `/api/users`                    | Crear usuario con `name` y `job`.                       |
| TestYard   | GET    | `/api/users/{id}`               | Consultar un usuario por ID.                            |
| TestYard   | PATCH  | `/api/users/{id}`               | Actualizar el puesto de un usuario.                     |
| TestYard   | DELETE | `/api/users/{id}`               | Eliminar un usuario de prueba.                          |
| TestYard   | GET    | `/api/auth/profile`             | Comprobar el rechazo de una consulta sin autenticación. |
| TestYard   | GET    | `/api/health`                   | Consultar el estado de la API.                          |
| TestYard   | POST   | `/api/auth/login`               | Iniciar sesión con `email` y `password` de prueba.      |
| TestYard   | GET    | `/api/notes`                    | Listar notas de la cuenta autenticada.                  |
| TestYard   | POST   | `/api/notes`                    | Crear nota con `title`, `description` y `category`.     |
| Toolshop   | GET    | `/products`                     | Listar productos del catálogo.                          |
| Toolshop   | GET    | `/products/{productId}`         | Consultar el detalle de un producto.                    |
| Toolshop   | GET    | `/products/search`              | Buscar productos con el parámetro `q`.                  |
| Toolshop   | GET    | `/products/{productId}/related` | Listar productos relacionados.                          |
| Toolshop   | GET    | `/categories`                   | Listar categorías.                                      |
| Toolshop   | GET    | `/categories/tree`              | Listar categorías y subcategorías.                      |
| Toolshop   | GET    | `/categories/tree/{categoryId}` | Consultar una categoría y sus subcategorías.            |
| Toolshop   | GET    | `/brands`                       | Listar marcas.                                          |
| Toolshop   | GET    | `/brands/{brandId}`             | Consultar el detalle de una marca.                      |
| Toolshop   | POST   | `/users/login`                  | Iniciar sesión con `email` y `password` de prueba.      |

## Operaciones adicionales previstas

| Aplicación | Método | Endpoint             | Descripción                              |
| ---------- | ------ | -------------------- | ---------------------------------------- |
| TestYard   | POST   | `/api/auth/logout`   | Cerrar la sesión de prueba.              |
| TestYard   | GET    | `/api/notes/{id}`    | Consultar una nota por ID.               |
| TestYard   | GET    | `/api/products`      | Listar productos del catálogo de prueba. |
| TestYard   | GET    | `/api/products/{id}` | Consultar un producto por ID.            |
