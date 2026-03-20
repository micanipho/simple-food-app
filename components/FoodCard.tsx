```typescript
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface FoodItemProps {
  id: string;
  name: string;
  description?: string | null;
  calories?: number | null;
  imageUrl?: string | null;
}

const FoodCard: React.FC<FoodItemProps> = ({ id, name, description, calories, imageUrl }) => {
  return (
    <Link href={`/food/${id}`} className="block">
      <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden">
        <div className="relative w-full h-48">
          <Image
            src={imageUrl || 'https://via.placeholder.com/400x300?text=No+Image'}
            alt={name}
            layout="fill"
            objectFit="cover"
            className="rounded-t-lg"
          />
        </div>
        <div className="p-4">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">{name}</h2>
          {description && (
            <p className="text-gray-600 text-sm mb-2 line-clamp-2">{description}</p>
          )}
          {calories && (
            <p className="text-gray-700 text-sm">
              Calories: <span className="font-medium">{calories} kcal</span>
            </p>
          )}
        </div>
      </div>
    </Link>
  );
};

export default FoodCard;
```