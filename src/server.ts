import express, { Request, Response } from 'express';
import cors from 'cors';
import prisma from './prisma';

const app = express();
app.use(cors());
app.use(express.static('public'));

app.get('/api/recipes', async (req: Request, res: Response) => {
  const ingredientsQuery = req.query.ingredients as string;
  const ingredients = ingredientsQuery ? ingredientsQuery.split(',') : [];

  const recipes = await prisma.recipe.findMany({
    where: ingredients.length > 0 ? {
      AND: ingredients.map(ing => ({
        searchText: { contains: ing.toLowerCase() }
      }))
    } : {}
  });
  
  res.json(recipes);
});

app.listen(3001, () => console.log('UI en http://localhost:3001'));