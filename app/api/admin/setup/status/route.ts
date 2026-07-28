import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const admin = await prisma.user.findFirst({
      where: {
        role: "ADMIN",
      },
      select: {
        id: true,
      },
    });

    return NextResponse.json({
      hasAdmin: !!admin,
    });
  } catch (error) {
    console.error(
      "Erreur vérification Admin :",
      error
    );

    return NextResponse.json(
      {
        error:
          "Erreur lors de la vérification.",
      },
      {
        status: 500,
      }
    );
  }
}