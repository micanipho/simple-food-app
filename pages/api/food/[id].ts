```typescript
import type { NextApiRequest, NextApiResponse } from 'next';
import prisma from '@/lib/prisma';
import { FoodItem } from '@prisma/client';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<FoodItem | { message: string }>
) {
  const { id } = req.query;

  if (typeof id !== 'string') {
    return res.status(400).json({ message: 'Invalid food item ID' });
  }

  if (req.method === 'GET') {
    try {
      const foodItem = await prisma.foodItem.findUnique({
        where: { id },
      });

      if (!foodItem) {
        return res.status(404).json({ message: `Food item with ID ${id} not found` });
      }

      res.status(200).json(foodItem);
    } catch (error) {
      console.error(`Failed to fetch food item with ID ${id}:`, error);
      res.status(500).json({ message: 'Internal Server Error' });
    }
  } else {
    res.setHeader('Allow', ['GET']);
    res.status(405).json({ message: `Method ${req.method} Not Allowed` });
  }
}
```