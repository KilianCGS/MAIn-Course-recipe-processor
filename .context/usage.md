# Uso

## Ejecutar importación

1. Genera la base de datos:

```bash
export DATABASE_URL="file:./dev.db"
npm run db:push
```

2. Ejecuta el importador:

```bash
npm run import
```

3. El programa leerá `recipes.txt`, consultará la API y guardará las recetas en `dev.db`.

## Scripts útiles

- `npm run import`: importa recetas desde `recipes.txt`.
- `npm run test-flow`: ejecuta un flujo de prueba similar.
- `npm run build`: compila TypeScript.
- `npm run db:push`: sincroniza el esquema Prisma con SQLite.
- `npx prisma studio`: explora la base de datos visualmente.
