import 'dotenv/config';
import prisma from './prisma';
import { importRecipesFromFile } from './importer';

async function runTestFlow(): Promise<void> {
  console.log('--- INICIO DE PRUEBA DE FLUJO ---');

  const result = await importRecipesFromFile('recipes.txt');

  console.log('Resultado de la prueba:');
  console.log(`- Nombres consultados: ${result.requestedRecipes}`);
  console.log(`- Recetas encontradas: ${result.foundRecipes}`);
  console.log(`- Recetas únicas guardadas: ${result.uniqueRecipes}`);
  console.log('--- PRUEBA FINALIZADA CON ÉXITO ---');
}

runTestFlow()
  .catch((error) => {
    console.error('Error en test-flow:', error instanceof Error ? error.message : error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });