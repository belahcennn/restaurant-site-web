import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

export async function POST(
  request: Request
) {
  try {
    const body = await request.json();

    const {
      name,
      email,
      password,
      adminCode,
    } = body;

    if (
      !name ||
      !email ||
      !password ||
      !adminCode
    ) {
      return NextResponse.json(
        {
          error:
            "Tous les champs sont obligatoires.",
        },
        {
          status: 400,
        }
      );
    }

    // Code secret pour créer un Admin
    if (
      adminCode !==
      process.env.ADMIN_INVITE_CODE
    ) {
      return NextResponse.json(
        {
          error:
            "Code d'invitation Admin incorrect.",
        },
        {
          status: 403,
        }
      );
    }

    const existingUser =
      await prisma.user.findUnique({
        where: {
          email,
        },
      });

    if (existingUser) {
      return NextResponse.json(
        {
          error:
            "Un compte avec cet email existe déjà.",
        },
        {
          status: 400,
        }
      );
    }

    const hashedPassword =
      await bcrypt.hash(password, 10);

    const admin =
      await prisma.user.create({
        data: {
          name,
          email,
          password: hashedPassword,
          role: "ADMIN",
        },
      });

    return NextResponse.json({
      success: true,
      message:
        "Compte Admin créé avec succès.",
      admin: {
        id: admin.id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
      },
    });

  } catch (error) {
    console.error(
      "Erreur création Admin :",
      error
    );

    return NextResponse.json(
      {
        error:
          "Erreur serveur.",
      },
      {
        status: 500,
      }
    );
  }
}