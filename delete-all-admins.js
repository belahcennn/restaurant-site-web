const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function main() {
  const result = await prisma.user.deleteMany({
    where: {
      role: "ADMIN",
    },
  });

  console.log(`✅ ${result.count} compte(s) Admin supprimé(s).`);
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });