import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";

export async function getAdminSession() {
  const cookieStore = await cookies();

  const token = cookieStore.get("admin_session")?.value;

  if (!token) {
    return null;
  }

  const session = await prisma.adminSession.findUnique({
    where: {
      token,
    },
    include: {
      user: true,
    },
  });

  if (!session) {
    return null;
  }

  // Vérifier si la session est expirée
  if (session.expiresAt < new Date()) {
    await prisma.adminSession.delete({
      where: {
        id: session.id,
      },
    });

    return null;
  }

  // Vérifier le rôle administrateur
  if (session.user.role !== "ADMIN") {
    return null;
  }

  return session;
}

// Fonction utilisée pour protéger les API Admin
export async function requireAdmin() {
  const session = await getAdminSession();

  if (!session) {
    return null;
  }

  return session;
}