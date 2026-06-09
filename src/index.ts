import 'dotenv/config';
import prisma from './prisma';
import { importRecipesFromFile } from './importer';

async function main(): Promise<void> {
  const inputPath = process.argv[2] || 'recipes.txt';

  const result = await importRecipesFromFile(inputPath);

  console.log('Proceso completado:');
  console.log(`- Nombres consultados: ${result.requestedRecipes}`);
  console.log(`- Recetas encontradas: ${result.foundRecipes}`);
  console.log(`- Recetas únicas guardadas/actualizadas: ${result.uniqueRecipes}`);
}

main()
  .catch((error) => {
    console.error('Error inesperado:', error instanceof Error ? error.message : error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
