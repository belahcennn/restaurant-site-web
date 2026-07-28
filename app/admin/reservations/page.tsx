import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/admin-auth";
import ReservationsClient from "./ReservationsClient";

export default async function ReservationsPage() {
  // Vérifier la session Admin
  const session = await getAdminSession();

  // Si la session n'est pas valide,
  // rediriger vers la page de connexion
  if (!session) {
    redirect("/admin/login");
  }

  // Afficher la page client des réservations
  return <ReservationsClient />;
}