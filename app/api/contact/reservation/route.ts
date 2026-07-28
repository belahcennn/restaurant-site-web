import { Resend } from "resend";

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
        `,
      });

    if (error) {
      console.error("Erreur Resend :", error);

      return Response.json(
        {
          error:
            "Erreur lors de l'envoi de la réservation.",
        },
        {
          status: 500,
        }
      );
    }

    return Response.json({
      success: true,
      message:
        "Réservation envoyée avec succès !",
      data,
    });

  } catch (error) {
    console.error("Erreur serveur :", error);

    return Response.json(
      {
        error: "Erreur serveur.",
      },
      {
        status: 500,
      }
    );
  }
}