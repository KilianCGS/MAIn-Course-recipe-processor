Main Course: Sistema de Ingesta Inteligente de Recetas

Este proyecto es un pipeline de datos diseñado para transformar la información de recetas de una API externa (TheMealDB) en una base de conocimientos estructurada y lista para ser utilizada en sistemas de recomendación o modelos de IA.



¿Qué tecnologías he usado? -> investigando un poco respecto a la idea, mi conclusión final (y dentro de los campos que controlo o en los que considero que puedo indagar sin perderme mucho)

- TypeScript: Es mi base principal. El tipado estricto es fundamental para evitar errores cuando manejas datos que vienen de fuera. Además en la actualidad siento que es algo que para cualquier junior, cuanto antes uno se acostumbre a utilizar y aprenderlo, mejor

- Node.js & Prisma: He usado Prisma como ORM porque simplifica mucho el manejo de bases de datos y me permite tener un control total sobre cómo se guardan las recetas. Seguramente habrá opciones más profesionales pero opté por algo "útil y sencillo"

- SQLite: Elegido por ser ágil y permitirme tener el proyecto funcionando de forma local sin configuraciones pesadas. No tengo una amplia experiencia en "grandes proyectos" así que opté por lo que se que funcionaría.

- Axios: Simplemente para gestionar las peticiones a la API de forma limpia y eficiente.



Estructura del proyecto

He organizado el código para que sea lo más sencillo de leer y, sobre todo, fácil de ampliar en el futuro. Los archivos básicamente se dividen en:

- services/: El corazón del proyecto. importer.ts gestiona el flujo de trabajo (leer, procesar, guardar) y mealApi.ts actúa como adaptador para limpiar la información que llega de la API.

- types.ts y utils.ts: Los uso para definir qué forma tienen nuestros datos y para tener funciones de apoyo (como crear slugs para URLs) bien localizadas.

- index.ts y test-flow.ts: Son mis puntos de entrada para ejecutar el programa y hacer pruebas rápidas.



Sobre el modelo de datos
He diseñado el esquema "Recipe" para que sea eficiente desde el primer día. Por ejemplo, he incluido un campo "searchText" que agrupa toda la información importante de la receta y me pareció útil de cara al cliente. 
La idea es que, si mañana queremos añadir un buscador, el sistema ya esté listo para encontrar resultados de forma casi instantánea. También he usado campos Json para los ingredientes, lo que nos da flexibilidad si en el futuro queremos añadir más detalles sin tener que reconstruir la base de datos.



Mi trabajo con la IA
He utilizado la IA como un pair programmer constante. Mi flujo de trabajo ha sido:

- Definición: Yo planteo el problema, la lógica de negocio y los tipos de datos en TypeScript. También investigué un poco la mejor forma de estructurar todo ya que aunque sea algo muy de "Junior que sale de bootcamp" considero que los principios SOLID no dejan de ser algo importante a tener en cuenta.

- Validación: Le pido a la IA que revise si hay formas más eficientes de ejecutar la lógica después de mi "pseudocódigo" o mi razonamiento. No me da miedo aprender de la tecnología.

Decisiones clave: He mantenido el control sobre la arquitectura final del schema.prisma y la indexación, ya que considero que estas decisiones son las que realmente definen el rendimiento de la aplicación. La IA propone, pero yo aseguro que el diseño tenga sentido para lo que queremos construir. Creo que siempre es importante tener bajo control "lo que uno está haciendo"



Futuras mejoras (también consultadas con la IA tras realizar pruebas en el proyecto)
- Caché: Añadir un sistema de caché para no hacer llamadas a la API de datos que ya tenemos.

- Búsqueda Avanzada: Implementar full-text search si el volumen de datos aumenta significativamente.

- UI: Crear un dashboard sencillo con Express para que cualquier persona del equipo pueda ver y consultar las recetas procesadas sin tocar código.