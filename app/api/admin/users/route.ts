import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-auth";
import bcrypt from "bcryptjs";

// GET : récupérer tous les administrateurs
export async function GET() {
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

  try {
    const admins = await prisma.user.findMany({
      where: {
        role: "ADMIN",
      },

      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
      },

      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json({
      admins,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error: "Erreur récupération administrateurs",
      },
      {
        status: 500,
      }
    );
  }
}


// POST : créer un nouvel administrateur
export async function POST(
  request: Request
) {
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

  try {
    const body = await request.json();

    const {
      name,
      email,
      password,
    } = body;

    // Vérification des champs
    if (
      !name ||
      !email ||
      !password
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

    // Vérifier la longueur du mot de passe
    if (password.length < 6) {
      return NextResponse.json(
        {
          error:
            "Le mot de passe doit contenir au moins 6 caractères.",
        },
        {
          status: 400,
        }
      );
    }

    // Vérifier si l'email existe déjà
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
            "Cet email est déjà utilisé.",
        },
        {
          status: 400,
        }
      );
    }

    // Hasher le mot de passe
    const hashedPassword =
      await bcrypt.hash(
        password,
        10
      );

    // Créer l'administrateur
    const newAdmin =
      await prisma.user.create({
        data: {
          name,
          email,
          password: hashedPassword,
          role: "ADMIN",
        },

        select: {
          id: true,
          name: true,
          email: true,
          role: true,
          createdAt: true,
        },
      });

    return NextResponse.json(
      {
        success: true,
        admin: newAdmin,
      },
      {
        status: 201,
      }
    );

  } catch (error) {
    console.error(
      "Erreur création admin :",
      error
    );

    return NextResponse.json(
      {
        error:
          "Erreur lors de la création de l'administrateur.",
      },
      {
        status: 500,
      }
    );
  }
}