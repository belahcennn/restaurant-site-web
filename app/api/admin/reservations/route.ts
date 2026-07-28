import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-auth";

export async function GET() {
  try {
    // Vérifier que l'utilisateur est bien Admin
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

    // Récupérer les réservations
    const reservations =
      await prisma.reservation.findMany({
        orderBy: {
          createdAt: "desc",
        },
      });

    // Statistiques
    const total = reservations.length;

    const pending = reservations.filter(
      (reservation) =>
        reservation.status === "PENDING"
    ).length;

    const confirmed = reservations.filter(
      (reservation) =>
        reservation.status === "CONFIRMED"
    ).length;

    const cancelled = reservations.filter(
      (reservation) =>
        reservation.status === "CANCELLED"
    ).length;

    return Response.json({
      reservations,
      statistics: {
        total,
        pending,
        confirmed,
        cancelled,
      },
    });

  } catch (error) {
    console.error(
      "Erreur récupération réservations :",
      error
    );

    return Response.json(
      {
        error:
          "Impossible de récupérer les réservations.",
      },
      {
        status: 500,
      }
    );
  }
}