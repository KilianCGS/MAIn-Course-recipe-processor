# Architecture

## Carpetas y archivos clave

- `src/index.ts`: punto de entrada principal que ejecuta el importador.
- `src/importer.ts`: flujo principal de lectura, consulta y almacenamiento.
- `src/services/mealApi.ts`: cliente de TheMealDB y transformación de datos.
- `src/prisma.ts`: inicializa el cliente Prisma con adaptador SQLite.
- `src/types.ts`: definiciones de tipos para recetas e ingredientes.
- `src/utils.ts`: utilidades de normalización de texto y slugificación.
- `prisma/schema.prisma`: modelo de datos para la entidad `Recipe`.
- `recipes.txt`: lista de recetas a buscar en la API.
- `prisma.config.cjs`: configuración de Prisma para el datasource.
- `.env`: configura `DATABASE_URL` y opcionalmente `THEMEALDB_KEY`.

## Flujo de datos

1. `src/index.ts` inicia la importación desde `recipes.txt`.
2. `src/importer.ts` lee los nombres de recetas y elimina duplicados.
3. Para cada nombre, `src/services/mealApi.ts` llama a TheMealDB con `/search.php?s=${nombre}`.
4. Los resultados se normalizan y se transforman en objetos `Recipe`.
5. Los datos transformados se guardan en SQLite usando Prisma.
