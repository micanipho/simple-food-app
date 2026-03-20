```typescript
import { GetServerSideProps } from 'next';
import Head from 'next/head';
import FoodCard from '@/components/FoodCard';
import { FoodItem } from '@prisma/client';

interface HomePageProps {
  foodItems: FoodItem[];
}

export const getServerSideProps: GetServerSideProps<HomePageProps> = async () => {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/food`);
    if (!res.ok) {
      throw new Error(`API call failed with status: ${res.status}`);
    }
    const foodItems: FoodItem[] = await res.json();
    return {
      props: {
        foodItems,
      },
    };
  } catch (error) {
    console.error('Error fetching food items:', error);
    return {
      props: {
        foodItems: [], // Return empty array on error
      },
    };
  }
};

const HomePage: React.FC<HomePageProps> = ({ foodItems }) => {
  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <Head>
        <title>Food App - Home</title>
        <meta name="description" content="Browse a list of delicious food items" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className="container mx-auto py-8">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-10">
          Delicious Food Items
        </h1>

        {foodItems.length === 0 ? (
          <p className="text-center text-gray-600 text-lg">No food items found. Add some data!</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {foodItems.map((item) => (
              <FoodCard
                key={item.id}
                id={item.id}
                name={item.name}
                description={item.description}
                calories={item.calories}
                imageUrl={item.imageUrl}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default HomePage;
```