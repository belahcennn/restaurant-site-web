import { prisma } from "@/lib/prisma";

// Récupérer tous les plats
export async function GET() {
  try {
    const menuItems = await prisma.menuItem.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

    return Response.json({
      success: true,
      menuItems,
    });
  } catch (error) {
    console.error("Erreur récupération menu :", error);

    return Response.json(
      {
        error: "Impossible de récupérer les plats.",
      },
      {
        status: 500,
      }
    );
  }
}

// Ajouter un plat
export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      name,
      description,
      price,
      image,
      category,
      available,
    } = body;

    if (
      !name ||
      !description ||
      price === undefined ||
      !category
    ) {
      return Response.json(
        {
          error: "Tous les champs obligatoires doivent être remplis.",
        },
        {
          status: 400,
        }
      );
    }

    const menuItem = await prisma.menuItem.create({
      data: {
        name,
        description,
        price: Number(price),
        image: image || null,
        category,
        available:
          available !== undefined
            ? Boolean(available)
            : true,
      },
    });

    return Response.json({
      success: true,
      menuItem,
    });
  } catch (error) {
    console.error("Erreur création plat :", error);

    return Response.json(
      {
        error: "Impossible de créer le plat.",
      },
      {
        status: 500,
      }
    );
  }
}