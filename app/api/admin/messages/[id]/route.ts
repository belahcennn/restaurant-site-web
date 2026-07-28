import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-auth";

export async function PATCH(
  request: Request,
  context: {
    params: Promise<{ id: string }>;
  }
) {
  try {
    // Vérifier que l'utilisateur est admin
    const admin = await requireAdmin();

    if (!admin) {
      return NextResponse.json(
        {
          error: "Accès non autorisé",
        },
        {
          status: 401,
        }
      );
    }

    const { id } = await context.params;

    // Marquer le message comme lu
    const message = await prisma.contactMessage.update({
      where: {
        id,
      },
      data: {
        isRead: true,
      },
    });

    return NextResponse.json({
      success: true,
      message,
    });
  } catch (error) {
    console.error(
      "Erreur marquage message comme lu :",
      error
    );

    return NextResponse.json(
      {
        error: "Impossible de marquer le message comme lu.",
      },
      {
        status: 500,
      }
    );
  }
}