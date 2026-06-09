import fs from 'fs/promises';
import path from 'path';
import { Prisma } from '@prisma/client';
import prisma from './prisma';
import { fetchRecipesByName } from './services/mealApi';
import type { Recipe } from './types';

export interface ImportResult {
  requestedRecipes: number;
  foundRecipes: number;
  uniqueRecipes: number;
}

export async function readRecipeNamesFromFile(inputPath = 'recipes.txt'): Promise<string[]> {
  const filePath = path.resolve(process.cwd(), inputPath);
  const content = await fs.readFile(filePath, 'utf-8');

  return Array.from(
    new Set(
      content
        .split(/\r?\n/)
        .map(line => line.trim())
        .filter(Boolean),
    ),
  );
}

async function saveRecipe(recipe: Recipe): Promise<void> {
  const payload = {
    ...recipe,
    ingredients: recipe.ingredients as unknown as Prisma.InputJsonValue,
    ingredientNames: recipe.ingredientNames as unknown as Prisma.InputJsonValue,
  };

  await prisma.recipe.upsert({
    where: { id: recipe.id },
    update: payload,
    create: payload,
  });
}

export async function importRecipesFromFile(inputPath = 'recipes.txt'): Promise<ImportResult> {
  const recipeNames = await readRecipeNamesFromFile(inputPath);

  if (recipeNames.length === 0) {
    throw new Error(`El fichero ${inputPath} no contiene ninguna receta válida.`);
  }

  let foundRecipes = 0;
  const uniqueRecipeIds = new Set<string>();

  for (const recipeName of recipeNames) {
    console.log(`Buscando recetas para: ${recipeName}...`);
    const recipes = await fetchRecipesByName(recipeName);

    if (recipes.length === 0) {
      console.log(`No se encontraron recetas para '${recipeName}'.`);
      continue;
    }

    foundRecipes += recipes.length;

    for (const recipe of recipes) {
      await saveRecipe(recipe);
      uniqueRecipeIds.add(recipe.id);
      console.log(`Receta guardada/actualizada: ${recipe.name} (${recipe.id}).`);
    }
  }

  return {
    requestedRecipes: recipeNames.length,
    foundRecipes,
    uniqueRecipes: uniqueRecipeIds.size,
  };
}
