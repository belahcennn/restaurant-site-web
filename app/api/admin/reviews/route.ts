import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";


// Récupérer tous les avis pour l'admin
export async function GET() {
  try {
    const reviews = await prisma.review.findMany({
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
        message: "Erreur récupération avis",
      },
      {
        status: 500,
      }
    );

  }
}


// Modifier un avis (valider)
export async function PUT(request: Request) {

  try {

    const body = await request.json();

    const { id, approved } = body;


    const review = await prisma.review.update({
      where: {
        id,
      },
      data: {
        approved,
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
        message: "Erreur modification avis",
      },
      {
        status: 500,
      }
    );

  }

}


// Supprimer un avis
export async function DELETE(request: Request) {

  try {

    const { id } = await request.json();


    await prisma.review.delete({
      where:{
        id,
      },
    });


    return NextResponse.json({
      success:true,
    });


  } catch(error){

    return NextResponse.json(
      {
        success:false,
        message:"Erreur suppression avis",
      },
      {
        status:500,
      }
    );

  }

}