```typescript
import type { NextApiRequest, NextApiResponse } from 'next';
import prisma from '@/lib/prisma';
import { FoodItem } from '@prisma/client';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<FoodItem[] | { message: string }>
) {
  if (req.method === 'GET') {
    try {
      const foodItems = await prisma.foodItem.findMany({
        orderBy: {
          name: 'asc',
        },
      });
      res.status(200).json(foodItems);
    } catch (error) {
      console.error('Failed to fetch food items:', error);
      res.status(500).json({ message: 'Internal Server Error' });
    }
  } else {
    res.setHeader('Allow', ['GET']);
    res.status(405).json({ message: `Method ${req.method} Not Allowed` });
  }
}
```