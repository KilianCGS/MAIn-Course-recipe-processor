export interface Ingredient {
  name: string;
  measure: string;
}

export interface Recipe {
  id: string;
  slug: string;
  name: string;
  category: string | null;
  area: string | null;
  instructions: string;
  ingredients: Ingredient[];
  ingredientNames: string[];
  searchText: string;
  tags: string | null;
  sourceUrl: string | null;
  thumbnail: string | null;
}
