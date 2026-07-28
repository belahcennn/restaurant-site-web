import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-auth";

export async function GET() {
  try {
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

    // =========================
    // STATISTIQUES
    // =========================

    const totalReservations =
      await prisma.reservation.count();

    const pendingReservations =
      await prisma.reservation.count({
        where: {
          status: "PENDING",
        },
      });

    const totalMessages =
      await prisma.contactMessage.count();

    const unreadMessages =
      await prisma.contactMessage.count({
        where: {
          isRead: false,
        },
      });

    const totalAdmins =
      await prisma.user.count({
        where: {
          role: "ADMIN",
        },
      });

    // =========================
    // DERNIÈRES RÉSERVATIONS
    // =========================

    const latestReservations =
      await prisma.reservation.findMany({
        orderBy: {
          createdAt: "desc",
        },
        take: 5,
      });

    // =========================
    // DERNIERS MESSAGES
    // =========================

    const latestMessages =
      await prisma.contactMessage.findMany({
        orderBy: {
          createdAt: "desc",
        },
        take: 5,
      });

    return NextResponse.json({
      success: true,

      stats: {
        totalReservations,
        pendingReservations,
        totalMessages,
        unreadMessages,
        totalAdmins,
      },

      latestReservations,
      latestMessages,
    });

  } catch (error) {
    console.error(
      "Erreur Dashboard Admin :",
      error
    );

    return NextResponse.json(
      {
        error:
          "Erreur lors de la récupération des données.",
      },
      {
        status: 500,
      }
    );
  }
}