# API Integration

## TheMealDB

La aplicación consulta TheMealDB mediante el endpoint de búsqueda:

- `https://www.themealdb.com/api/json/v1/1/search.php?s=${nombre}`

Se usa la clave gratuita `1` por defecto.

## Transformación de datos

Para cada receta recibida, se crean los siguientes elementos:

- `normalizedName`: nombre limpio.
- `category`, `area`: valores opcionales.
- `ingredients`: lista de objetos `{ name, measure }`.
- `ingredientNames`: lista de nombres en minúsculas.
- `searchText`: texto compuesto con nombre, categoría, área, tags e ingredientes.
- `slug`: generado a partir del nombre y el ID.
- `sourceUrl`: URL de la fuente o vídeo.
- `thumbnail`: URL de imagen.

Esto produce un objeto apto para búsquedas e IA.
