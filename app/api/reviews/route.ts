import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";


// Afficher les avis validés (côté client)
export async function GET() {
  try {
    const reviews = await prisma.review.findMany({
      where: {
        approved: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json({
      success: true,
      reviews,
    });

  } catch (error) {

    return NextResponse.json(
      {
        success: false,
        message: "Erreur lors de la récupération des avis",
      },
      {
        status: 500,
      }
    );

  }
}


// Ajouter un nouvel avis (client)
export async function POST(request: Request) {

  try {

    const body = await request.json();

    const {
      name,
      rating,
      comment,
    } = body;


    const review = await prisma.review.create({
      data: {
        name,
        rating,
        comment,
        approved: false,
      },
    });


    return NextResponse.json({
      success: true,
      review,
    });


  } catch (error) {

    return NextResponse.json(
      {
        success: false,
        message: "Erreur création avis",
      },
      {
        status: 500,
      }
    );

  }

}