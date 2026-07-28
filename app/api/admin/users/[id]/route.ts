import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-auth";

export async function DELETE(
  request: Request,
  context: {
    params: Promise<{ id: string }>;
  }
) {
  try {
    // Vérifier que la personne connectée est Admin
    const currentAdmin = await requireAdmin();

    if (!currentAdmin) {
      return NextResponse.json(
        {
          error: "Accès non autorisé",
        },
        {
          status: 401,
        }
      );
    }

    // Récupérer l'id dans l'URL
    const { id } = await context.params;

    // Empêcher un administrateur de supprimer son propre compte
    if (currentAdmin.userId === id) {
      return NextResponse.json(
        {
          error:
            "Vous ne pouvez pas supprimer votre propre compte administrateur.",
        },
        {
          status: 400,
        }
      );
    }

    // Vérifier que l'administrateur existe
    const admin = await prisma.user.findUnique({
      where: {
        id,
      },
    });

    if (!admin) {
      return NextResponse.json(
        {
          error: "Administrateur introuvable.",
        },
        {
          status: 404,
        }
      );
    }

    // Vérifier que le compte est bien ADMIN
    if (admin.role !== "ADMIN") {
      return NextResponse.json(
        {
          error:
            "Ce compte n'est pas un administrateur.",
        },
        {
          status: 400,
        }
      );
    }

    // Supprimer l'administrateur
    await prisma.user.delete({
      where: {
        id,
      },
    });

    return NextResponse.json({
      success: true,
      message: "Administrateur supprimé avec succès.",
    });
  } catch (error) {
    console.error(
      "Erreur suppression administrateur :",
      error
    );

    return NextResponse.json(
      {
        error:
          "Erreur lors de la suppression de l'administrateur.",
      },
      {
        status: 500,
      }
    );
  }
}