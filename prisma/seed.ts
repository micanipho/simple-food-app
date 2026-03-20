import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log(`Start seeding ...`);

  const foodItemsData = [
    {
      name: 'Grilled Salmon with Asparagus',
      description: 'Healthy and delicious grilled salmon fillet served with steamed asparagus.',
      calories: 400,
      protein: 35.5,
      carbohydrates: 5.2,
      fat: 25.1,
      imageUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=2080&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    },
    {
      name: 'Chicken Caesar Salad',
      description: 'Classic Caesar salad with grilled chicken breast, romaine lettuce, croutons, and Parmesan cheese.',
      calories: 320,
      protein: 30.0,
      carbohydrates: 15.0,
      fat: 15.0,
      imageUrl: 'https://images.unsplash.com/photo-1579621970795-87facc2f976d?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    },
    {
      name: 'Vegetable Stir-fry',
      description: 'Assortment of fresh vegetables stir-fried in a light soy sauce, served with brown rice.',
      calories: 280,
      protein: 10.0,
      carbohydrates: 40.0,
      fat: 10.0,
      imageUrl: 'https://images.unsplash.com/photo-1512058564366-185102377fd5?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    },
    {
      name: 'Beef Burger with Fries',
      description: 'Juicy beef patty with lettuce, tomato, onion, and cheese, served with crispy french fries.',
      calories: 700,
      protein: 40.0,
      carbohydrates: 60.0,
      fat: 35.0,
      imageUrl: 'https://images.unsplash.com/photo-1568901346379-8ce8e178a9c3?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    },
    {
      name: 'Margherita Pizza',
      description: 'Classic Italian pizza with tomato sauce, mozzarella cheese, and fresh basil.',
      calories: 600,
      protein: 25.0,
      carbohydrates: 70.0,
      fat: 25.0,
      imageUrl: 'https://images.unsplash.com/photo-1604382181585-7170a793c781?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    },
  ];

  for (const data of foodItemsData) {
    const foodItem = await prisma.foodItem.create({
      data: data,
    });
    console.log(`Created food item with id: ${foodItem.id}`);
  }

  console.log(`Seeding finished.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });