import axios from 'axios';
import { normalizeText, slugify } from '../utils';
import type { Recipe, Ingredient } from '../types';

const API_URL = process.env.THEMEALDB_API_URL || 'https://www.themealdb.com/api/json/v1/1/search.php';
const MAX_INGREDIENTS = 20;

interface MealDbMeal {
  idMeal: string | null;
  strMeal: string | null;
  strCategory: string | null;
  strArea: string | null;
  strInstructions: string | null;
  strTags: string | null;
  strSource: string | null;
  strYoutube: string | null;
  strMealThumb: string | null;
  [key: string]: string | null;
}

interface MealDbResponse {
  meals: MealDbMeal[] | null;
}

function buildIngredients(meal: MealDbMeal): Ingredient[] {
  const ingredients: Ingredient[] = [];

  for (let index = 1; index <= MAX_INGREDIENTS; index += 1) {
    const name = normalizeText(meal[`strIngredient${index}`]);
    const measure = normalizeText(meal[`strMeasure${index}`]);

    if (!name) {
      continue;
    }

    ingredients.push({ name, measure });
  }

  return ingredients;
}

export async function fetchRecipesByName(name: string): Promise<Recipe[]> {
  try {
    const response = await axios.get<MealDbResponse>(API_URL, { params: { s: name } });

    if (!response.data.meals) {
      return [];
    }

    return response.data.meals.map((meal) => {
      const normalizedName = normalizeText(meal.strMeal);
      const category = normalizeText(meal.strCategory) || null;
      const area = normalizeText(meal.strArea) || null;
      const tags = normalizeText(meal.strTags)
        .split(',')
        .map((tag) => tag.trim())
        .filter(Boolean);

      const ingredients = buildIngredients(meal);
      const ingredientNames = ingredients.map((item) => item.name.toLowerCase());
      const searchText = [
        normalizedName,
        category,
        area,
        tags.join(' '),
        ingredientNames.join(' '),
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();

      const id = normalizeText(meal.idMeal);
      const slug = `${slugify(normalizedName)}-${id}`;

      return {
        id,
        slug,
        name: normalizedName,
        category,
        area,
        instructions: normalizeText(meal.strInstructions).replace(/\r\n/g, '\n'),
        ingredients,
        ingredientNames,
        searchText,
        tags: tags.length ? tags.join(', ') : null,
        sourceUrl: normalizeText(meal.strSource) || normalizeText(meal.strYoutube) || null,
        thumbnail: normalizeText(meal.strMealThumb) || null,
      };
    });
  } catch (error) {
    console.error(`Error al buscar la receta ${name}:`, error instanceof Error ? error.message : error);
    return [];
  }
}
