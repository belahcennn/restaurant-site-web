import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import crypto from "crypto";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const { email, password } = body;

    // Vérifier les champs
    if (!email || !password) {
      return Response.json(
        {
          error: "Email et mot de passe obligatoires.",
        },
        {
          status: 400,
        }
      );
    }

    // Rechercher l'utilisateur
    const user = await prisma.user.findUnique({
      where: {
        email: email.toLowerCase().trim(),
      },
    });

    // Vérifier si l'utilisateur existe
    if (!user) {
      return Response.json(
        {
          error: "Email ou mot de passe incorrect.",
        },
        {
          status: 401,
        }
      );
    }

    // Vérifier le rôle Admin
    if (user.role !== "ADMIN") {
      return Response.json(
        {
          error: "Accès réservé aux administrateurs.",
        },
        {
          status: 403,
        }
      );
    }

    // Vérifier le mot de passe
    const passwordIsValid = await bcrypt.compare(
      password,
      user.password
    );

    if (!passwordIsValid) {
      return Response.json(
        {
          error: "Email ou mot de passe incorrect.",
        },
        {
          status: 401,
        }
      );
    }

    // Générer un token de session sécurisé
    const token = crypto.randomBytes(32).toString("hex");

    // Session valable 7 jours
    const expiresAt = new Date();

    expiresAt.setDate(
      expiresAt.getDate() + 7
    );

    // Enregistrer la session dans la base de données
    await prisma.adminSession.create({
      data: {
        token,
        userId: user.id,
        expiresAt,
      },
    });

    // Créer la réponse
    const response = Response.json({
      success: true,
      message: "Connexion réussie.",
    });

    // Ajouter le cookie sécurisé
    response.headers.append(
      "Set-Cookie",
      [
        `admin_session=${token}`,
        "HttpOnly",
        "Path=/",
        "Max-Age=604800",
        "SameSite=Lax",
      ].join("; ")
    );

    return response;

  } catch (error) {
    console.error(
      "Erreur connexion Admin :",
      error
    );

    return Response.json(
      {
        error:
          "Erreur serveur lors de la connexion.",
      },
      {
        status: 500,
      }
    );
  }
}