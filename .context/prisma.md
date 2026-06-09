# Prisma & Database

## Esquema

El modelo `Recipe` en `prisma/schema.prisma` contiene los siguientes campos:

- `id`: clave primaria, ID de TheMealDB.
- `slug`: identificador legible y único.
- `name`: nombre de la receta.
- `category`, `area`: metadatos opcionales.
- `instructions`: instrucciones de preparación.
- `ingredients`: JSON con una lista de ingredientes y medidas.
- `ingredientNames`: JSON con nombres de ingredientes en minúsculas.
- `searchText`: texto compuesto para búsquedas y procesamiento por IA.
- `tags`: etiquetas de la receta.
- `sourceUrl`: URL de la fuente o vídeo.
- `thumbnail`: imagen de la receta.
- `createdAt`, `updatedAt`: timestamps automáticos.

## Configuración

- `prisma.config.cjs` define el datasource `db.url` usando `DATABASE_URL`.
- `src/prisma.ts` crea un `PrismaClient` con el adaptador `@prisma/adapter-better-sqlite3`.
- `npm run db:push` sincroniza el esquema con SQLite.
