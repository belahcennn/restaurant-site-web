const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");

const prisma = new PrismaClient();

async function main() {
  const password = await bcrypt.hash(
    "Admin123!",
    10
  );

  const admin = await prisma.user.upsert({
    where: {
      email: "admin@lepetitchef.com",
    },

    update: {
      password,
      role: "ADMIN",
    },

    create: {
      name: "Administrateur",
      email: "admin@lepetitchef.com",
      password,
      role: "ADMIN",
    },
  });

  console.log(
    "✅ Administrateur créé avec succès :",
    admin.email
  );
}

main()
  .catch((error) => {
    console.error(
      "❌ Erreur lors de la création de l'admin :",
      error
    );

    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });