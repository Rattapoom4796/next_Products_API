import { PrismaClient } from '@prisma/client'
import 'dotenv/config';

const prisma = new PrismaClient()

async function seedCategory() {
  await prisma.category.createMany({  
    data: [
      { name: "Books" },
      { name: "Games" },
      { name: "Beauty" },
    ],
    skipDuplicates: true,
  });
}

async function seedProduct() {
  // หา categoryId แต่ละประเภท
  const Books = await prisma.category.findUnique({ where: { name: "Books" } });
  const Games = await prisma.category.findUnique({ where: { name: "Games" } });
  const Beauty = await prisma.category.findUnique({ where: { name: "Beauty" } });

  // เช็คว่าหาเจอไหมก่อนจะใช้
  if (!Books || !Games || !Beauty) {
    throw new Error("Category not found");
  }

  // สร้างสินค้า 5 ชนิดต่อ category
  const products = [
    // Books 5 ชนิด
    { name: "The Great Gatsby", description: "Classic novel", price: 350, categoryId: Books.id },
    { name: "Harry Potter", description: "Fantasy book", price: 400, categoryId: Books.id },
    { name: "1984", description: "Dystopian novel", price: 300, categoryId: Books.id },
    { name: "Clean Code", description: "Programming book", price: 750, categoryId: Books.id },
    { name: "The Alchemist", description: "Inspirational story", price: 320, categoryId: Books.id },

    // Games 5 ชนิด
    { name: "Chess Set", description: "Wooden board", price: 1200, categoryId: Games.id },
    { name: "Monopoly", description: "Board game", price: 800, categoryId: Games.id },
    { name: "Video Game Console", description: "Latest model", price: 12000, categoryId: Games.id },
    { name: "Playing Cards", description: "Standard deck", price: 150, categoryId: Games.id },
    { name: "Puzzle 1000 pcs", description: "Challenging puzzle", price: 450, categoryId: Games.id },

    // Beauty 5 ชนิด
    { name: "Lipstick", description: "Matte red", price: 250, categoryId: Beauty.id },
    { name: "Foundation", description: "Liquid, medium tone", price: 400, categoryId: Beauty.id },
    { name: "Perfume", description: "Floral scent", price: 1200, categoryId: Beauty.id },
    { name: "Face Cream", description: "Moisturizing", price: 300, categoryId: Beauty.id },
    { name: "Shampoo", description: "Hair care", price: 180, categoryId: Beauty.id },
  ];

  await prisma.product.createMany({
    data: products,
    skipDuplicates: true,
  });
}

async function seedUser() {
  await prisma.user.create({
    data : { 
      name: "Pard",
      email: "dimon@gmail.com",
      password: "447964002",
    },
  });
}

async function main() { 
  //await prisma.product.deleteMany(); // ลบข้อมูลเก่าออกก่อน
  //await prisma.user.deleteMany(); // ลบข้อมูลผู้ใช้เก่าออกก่อน
  await seedCategory();
  await seedProduct();
  await seedUser();
  console.log("Seeded data successfully!"); 
}

main()

  .catch((e) => { 
    console.error(e); 
    process.exit(1); 
  })
  .finally(async () => { 
    await prisma.$disconnect(); 
  });
