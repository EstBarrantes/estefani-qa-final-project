# estefani-qa-final-project

# Estefani Barrantes Angulo

## Descripción

Proyecto final de QA Automation para TestYard y Toolshop. Incluye pruebas de API y de interfaz web con reportes locales y en GitHub Actions.

## Objetivos

- Validar las respuestas de las APIs y los flujos principales de ambas aplicaciones.
- Ejecutar las pruebas automáticamente en GitHub Actions y conservar sus resultados.

## Documentación

- La documentación se encuentra en la carpeta docs

## Tecnologías utilizadas

JavaScript, Node.js, Postman, Newman, Playwright y GitHub Actions.

## Requisitos de instalación

Node.js 22, npm y una copia del repositorio. Postman es opcional para revisar las colecciones.

## Instrucciones para instalar dependencias

Desde la raíz del proyecto, instala las dependencias y Chromium.

```bash
npm ci
npx playwright install chromium
```

## Configuración de variables de entorno

Crea un archivo `.env` en la raíz y reemplaza los valores de ejemplo.

```dotenv
TESTYARD_SANDBOX_ID=<ID de tu sandbox de TestYard>
TOOLSHOP_EMAIL=<correo de la cuenta demo de Toolshop>
TOOLSHOP_PASSWORD=<contraseña de la cuenta demo de Toolshop>
```

En GitHub, configura `TESTYARD_SANDBOX_ID` como variable del repositorio y `TOOLSHOP_EMAIL` y `TOOLSHOP_PASSWORD` como secretos de Actions.

Newman y Playwright usan las mismas credenciales de Toolshop. Para ejecutar TS-06 desde Postman, asigna los valores locales de `TOOLSHOP_EMAIL` y `TOOLSHOP_PASSWORD` en el ambiente Toolshop.

## Cómo ejecutar Newman

```bash
npm run test:newman
```

## Cómo ejecutar Playwright API

```bash
npm run test:api
```

## Cómo ejecutar Playwright UI

```bash
npm run test:ui
```

Si Cloudflare muestra su página de verificación, los casos UI de Toolshop afectados se registran como omitidos.

## Cómo consultar los reportes

- **Newman** · Abre los archivos JUnit en `reports/newman/`.
- **Playwright** · Ejecuta `npx playwright show-report` para abrir el reporte HTML más reciente.
- **GitHub Actions** · Abre una ejecución y descarga el artefacto `qa-test-reports`.

## Enlace al pipeline de GitHub Actions

El [pipeline QA Automation CI](https://github.com/EstBarrantes/estefani-qa-final-project/actions/workflows/ci.yml) ejecuta las tres suites con cada push a `main` o pull request hacia `main`.
