import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-auth";

type Context = {
  params: Promise<{
    id: string;
  }>;
};


// Modifier le statut d'une réservation
export async function PATCH(
  request: Request,
  context: Context
) {
  try {
    // Vérifier la session Admin
    const admin = await requireAdmin();

    if (!admin) {
      return Response.json(
        {
          error: "Accès non autorisé.",
        },
        {
          status: 401,
        }
      );
    }

    const { id } = await context.params;

    const body = await request.json();

    const { status } = body;

    // Vérifier le statut
    if (
      status !== "PENDING" &&
      status !== "CONFIRMED" &&
      status !== "CANCELLED"
    ) {
      return Response.json(
        {
          error: "Statut invalide.",
        },
        {
          status: 400,
        }
      );
    }

    // Vérifier si la réservation existe
    const existingReservation =
      await prisma.reservation.findUnique({
        where: {
          id,
        },
      });

    if (!existingReservation) {
      return Response.json(
        {
          error: "Réservation introuvable.",
        },
        {
          status: 404,
        }
      );
    }

    // Modifier le statut
    const reservation =
      await prisma.reservation.update({
        where: {
          id,
        },
        data: {
          status,
        },
      });

    return Response.json({
      success: true,
      reservation,
    });

  } catch (error) {
    console.error(
      "Erreur modification réservation :",
      error
    );

    return Response.json(
      {
        error:
          "Impossible de modifier la réservation.",
      },
      {
        status: 500,
      }
    );
  }
}


// Supprimer une réservation
export async function DELETE(
  request: Request,
  context: Context
) {
  try {
    // Vérifier la session Admin
    const admin = await requireAdmin();

    if (!admin) {
      return Response.json(
        {
          error: "Accès non autorisé.",
        },
        {
          status: 401,
        }
      );
    }

    const { id } = await context.params;

    // Vérifier si la réservation existe
    const existingReservation =
      await prisma.reservation.findUnique({
        where: {
          id,
        },
      });

    if (!existingReservation) {
      return Response.json(
        {
          error: "Réservation introuvable.",
        },
        {
          status: 404,
        }
      );
    }

    // Supprimer la réservation
    await prisma.reservation.delete({
      where: {
        id,
      },
    });

    return Response.json({
      success: true,
      message:
        "Réservation supprimée avec succès.",
    });

  } catch (error) {
    console.error(
      "Erreur suppression réservation :",
      error
    );

    return Response.json(
      {
        error:
          "Impossible de supprimer la réservation.",
      },
      {
        status: 500,
      }
    );
  }
}