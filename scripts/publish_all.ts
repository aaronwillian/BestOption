import prisma from "../src/lib/prisma";

async function main() {
  const result = await prisma.product.updateMany({
    data: {
      published: true,
      publishedAt: new Date()
    }
  });
  console.log(`Updated ${result.count} products to be published.`);
}

main().catch(console.error).finally(() => prisma.$disconnect());
