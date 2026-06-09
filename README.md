Main Course: Sistema de Ingesta Inteligente de Recetas

Este proyecto es un pipeline de datos diseñado para transformar la información de recetas de una API externa (TheMealDB) en una base de conocimientos estructurada y lista para ser utilizada en sistemas de recomendación o modelos de IA.



¿Qué tecnologías he usado? -> investigando un poco respecto a la idea, mi conclusión final (y dentro de los campos que controlo o en los que considero que puedo indagar sin perderme mucho)

- TypeScript: Es mi base principal. El tipado estricto es fundamental para evitar errores cuando manejas datos que vienen de fuera. Además en la actualidad siento que es algo que para cualquier junior, cuanto antes uno se acostumbre uno a utilizaro y aprenderlo, mejor

- Node.js & Prisma: He usado Prisma como ORM porque simplifica mucho el manejo de bases de datos y me permite tener un control total sobre cómo se guardan las recetas. Seguramente habrá opciones más profesionales pero opté por algo "útil y sencillo"

- SQLite: Elegido por ser ágil y permitirme tener el proyecto funcionando de forma local sin configuraciones pesadas. No tengo una amplia experiencia en "grandes proyectos" así que opté por lo que se que funcionaría.

- Axios: Simplemente para gestionar las peticiones a la API de forma limpia y eficiente.

- Para la UI elegí la herramienta más rápida y sencilla (html + js + tailwind) para dar un valor añadido inmediato y cómodo, ya que me puse 3 horas como máximo de límite para realizar el proyecto.

Estructura del proyecto

He organizado el código para que sea lo más sencillo de leer y, sobre todo, fácil de ampliar en el futuro. Los archivos básicamente se dividen en:

- services/: El corazón del proyecto. importer.ts gestiona el flujo de trabajo (leer, procesar, guardar) y mealApi.ts actúa como adaptador para limpiar la información que llega de la API.

- types.ts y utils.ts: Los uso para definir qué forma tienen nuestros datos y para tener funciones de apoyo (como crear slugs para URLs) bien localizadas.

- index.ts y test-flow.ts: Son mis puntos de entrada para ejecutar el programa y hacer pruebas rápidas.



Sobre el modelo de datos

He diseñado el esquema "Recipe" para que sea eficiente desde el primer día. Por ejemplo, he incluido un campo "searchText" que agrupa toda la información importante de la receta y me pareció útil de cara al cliente. 
La idea es que, si mañana queremos añadir un buscador, el sistema ya esté listo para encontrar resultados de forma casi instantánea. También he usado campos Json para los ingredientes, lo que nos da flexibilidad si en el futuro queremos añadir más detalles sin tener que reconstruir la base de datos.



