// types/food.ts
export interface FoodItem {
  id: string;
  name: string;
  description: string | null;
  calories: number | null;
  protein: number | null;
  carbohydrates: number | null;
  fat: number | null;
  imageUrl: string | null;
  createdAt: string; // ISO string
  updatedAt: string; // ISO string
}