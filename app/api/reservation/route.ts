import { Resend } from "resend";
import { prisma } from "@/lib/prisma";

const resend = new Resend(
  process.env.RESEND_API_KEY
);

export async function POST(
  request: Request
) {
  try {
    const body = await request.json();

    const {
      name,
      email,
      phone,
      date,
      time,
      guests,
      specialRequest,
    } = body;

    if (
      !name ||
      !email ||
      !phone ||
      !date ||
      !time ||
      !guests
    ) {
      return Response.json(
        {
          error:
            "Tous les champs obligatoires doivent être remplis.",
        },
        {
          status: 400,
        }
      );
    }

    // Enregistrer la réservation dans la base de données
    const reservation =
      await prisma.reservation.create({
        data: {
          name,
          email,
          phone,
          date,
          time,
          guests: Number(guests),
          specialRequest:
            specialRequest || null,
        },
      });

    // Envoyer un email de notification
    const { data, error } =
      await resend.emails.send({
        from:
          "LE PETIT CHEF <onboarding@resend.dev>",

        to: [
          "belahcenhassna43@gmail.com",
        ],

        subject:
          `Nouvelle réservation - ${name}`,

        replyTo: email,

        text: `
NOUVELLE RÉSERVATION

Nom : ${name}

Email : ${email}

Téléphone : ${phone}

Date : ${date}

Heure : ${time}

Nombre de personnes : ${guests}

Demande spéciale :
${specialRequest || "Aucune"}

ID de réservation :
${reservation.id}
        `,
      });

    if (error) {
      console.error(
        "Erreur Resend :",
        error
      );

      return Response.json(
        {
          error:
            "La réservation a été enregistrée, mais l'email n'a pas pu être envoyé.",
        },
        {
          status: 500,
        }
      );
    }

    return Response.json({
      success: true,

      message:
        "Réservation enregistrée et envoyée avec succès !",

      reservation,
      data,
    });

  } catch (error) {
    console.error(
      "Erreur serveur :",
      error
    );

    return Response.json(
      {
        error:
          "Erreur serveur lors de l'enregistrement de la réservation.",
      },
      {
        status: 500,
      }
    );
  }
}