```typescript
import { GetServerSideProps } from 'next';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import { FoodItem } from '@prisma/client';

interface FoodDetailPageProps {
  foodItem: FoodItem | null;
}

export const getServerSideProps: GetServerSideProps<FoodDetailPageProps> = async (context) => {
  const { id } = context.params || {};

  if (typeof id !== 'string') {
    return {
      notFound: true,
    };
  }

  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/food/${id}`);

    if (res.status === 404) {
      return { notFound: true };
    }
    if (!res.ok) {
      throw new Error(`API call failed with status: ${res.status}`);
    }

    const foodItem: FoodItem = await res.json();
    return {
      props: {
        foodItem,
      },
    };
  } catch (error) {
    console.error(`Error fetching food item with ID ${id}:`, error);
    return {
      props: {
        foodItem: null,
      },
    };
  }
};

const FoodDetailPage: React.FC<FoodDetailPageProps> = ({ foodItem }) => {
  if (!foodItem) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Food Item Not Found</h1>
          <p className="text-gray-600 mb-6">The food item you are looking for does not exist.</p>
          <Link href="/" className="text-blue-600 hover:underline">
            Go back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <Head>
        <title>{foodItem.name} - Food App</title>
        <meta name="description" content={`Details for ${foodItem.name}`} />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className="container mx-auto py-8">
        <Link href="/" className="inline-flex items-center text-blue-600 hover:underline mb-6">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 mr-1"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M12.707 14.707a1 1 0 01-1.414 0L7.586 10l3.707-3.707a1 1 0 011.414 1.414L10.414 10l2.293 2.293a1 1 0 010 1.414z"
              clipRule="evenodd"
            />
          </svg>
          Back to Food List
        </Link>

        <div className="bg-white rounded-lg shadow-lg overflow-hidden md:flex">
          <div className="md:w-1/2 relative h-64 md:h-auto">
            <Image
              src={foodItem.imageUrl || 'https://via.placeholder.com/800x600?text=No+Image'}
              alt={foodItem.name}
              layout="fill"
              objectFit="cover"
              className="rounded-t-lg md:rounded-l-lg md:rounded-t-none"
            />
          </div>
          <div className="md:w-1/2 p-6 md:p-8">
            <h1 className="text-4xl font-extrabold text-gray-900 mb-4">{foodItem.name}</h1>
            {foodItem.description && (
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                {foodItem.description}
              </p>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-gray-800">
              {foodItem.calories !== null && (
                <p className="text-lg">
                  <span className="font-semibold">Calories:</span> {foodItem.calories} kcal
                </p>
              )}
              {foodItem.protein !== null && (
                <p className="text-lg">
                  <span className="font-semibold">Protein:</span> {foodItem.protein}g
                </p>
              )}
              {foodItem.carbohydrates !== null && (
                <p className="text-lg">
                  <span className="font-semibold">Carbohydrates:</span> {foodItem.carbohydrates}g
                </p>
              )}
              {foodItem.fat !== null && (
                <p className="text-lg">
                  <span className="font-semibold">Fat:</span> {foodItem.fat}g
                </p>
              )}
            </div>

            <div className="mt-8 text-sm text-gray-500">
              <p>Created: {new Date(foodItem.createdAt).toLocaleDateString()}</p>
              <p>Last Updated: {new Date(foodItem.updatedAt).toLocaleDateString()}</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default FoodDetailPage;
```