import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const messages =
      await prisma.contactMessage.findMany({
        orderBy: {
          createdAt: "desc",
        },
      });

    return NextResponse.json({
      success: true,
      messages,
    });

  } catch (error) {
    console.error(
      "Erreur récupération messages :",
      error
    );

    return NextResponse.json(
      {
        success: false,
        error:
          "Impossible de récupérer les messages.",
      },
      {
        status: 500,
      }
    );
  }
}