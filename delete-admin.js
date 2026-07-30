const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function main() {
  await prisma.user.delete({
    where: {
      email: "admin2@lepetitchef.com",
    },
  });

  console.log("✅ Ancien compte Admin supprimé.");
}

main()
  .catch((e) => {
    console.error("Erreur :", e);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });