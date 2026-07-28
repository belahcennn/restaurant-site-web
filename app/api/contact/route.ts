import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(
  request: Request
) {
  try {
    const body = await request.json();

    const {
      name,
      email,
      subject,
      message,
    } = body;

    if (
      !name ||
      !email ||
      !subject ||
      !message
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

    const newMessage =
      await prisma.contactMessage.create({
        data: {
          name,
          email,
          subject,
          message,
        },
      });

    return NextResponse.json({
      success: true,
      message: newMessage,
    });

  } catch (error) {
    console.error(
      "Erreur création message :",
      error
    );

    return NextResponse.json(
      {
        error:
          "Erreur lors de l'enregistrement du message.",
      },
      {
        status: 500,
      }
    );
  }
}