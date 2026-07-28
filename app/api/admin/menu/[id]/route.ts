import { prisma } from "@/lib/prisma";

type Context = {
  params: Promise<{
    id: string;
  }>;
};

// Modifier un plat
export async function PATCH(
  request: Request,
  context: Context
) {
  try {
    const { id } = await context.params;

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
          error:
            "Tous les champs obligatoires doivent être remplis.",
        },
        {
          status: 400,
        }
      );
    }

    const menuItem =
      await prisma.menuItem.update({
        where: {
          id,
        },
        data: {
          name,
          description,
          price: Number(price),
          image: image || null,
          category,
          available: Boolean(available),
        },
      });

    return Response.json({
      success: true,
      menuItem,
    });
  } catch (error) {
    console.error(
      "Erreur modification plat :",
      error
    );

    return Response.json(
      {
        error:
          "Impossible de modifier le plat.",
      },
      {
        status: 500,
      }
    );
  }
}

// Supprimer un plat
export async function DELETE(
  request: Request,
  context: Context
) {
  try {
    const { id } = await context.params;

    await prisma.menuItem.delete({
      where: {
        id,
      },
    });

    return Response.json({
      success: true,
      message:
        "Plat supprimé avec succès.",
    });
  } catch (error) {
    console.error(
      "Erreur suppression plat :",
      error
    );

    return Response.json(
      {
        error:
          "Impossible de supprimer le plat.",
      },
      {
        status: 500,
      }
    );
  }
}