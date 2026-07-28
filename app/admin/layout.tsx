import Link from "next/link";
import LogoutButton from "./LogoutButton";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        background: "#f5f5f5",
      }}
    >
      {/* Sidebar */}
      <aside
        style={{
          width: "240px",
          background: "#1f1f1f",
          color: "white",
          padding: "30px 20px",
        }}
      >
        <h2
          style={{
            color: "#f97316",
            marginBottom: "40px",
          }}
        >
          LE PETIT CHEF
        </h2>


        <nav
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "15px",
          }}
        >

          {/* Dashboard */}
          <Link
            href="/admin"
            style={{
              color: "white",
              textDecoration: "none",
              padding: "12px",
            }}
          >
            🏠 Dashboard
          </Link>


          {/* Réservations */}
          <Link
            href="/admin/reservations"
            style={{
              color: "white",
              textDecoration: "none",
              padding: "12px",
            }}
          >
            📅 Réservations
          </Link>
<Link
  href="/admin/menu"
  style={{
    color: "white",
    textDecoration: "none",
    padding: "12px",
  }}
>
  🍽️ Gestion du menu
</Link>

          {/* Avis clients */}
          <Link
            href="/admin/reviews"
            style={{
              color: "white",
              textDecoration: "none",
              padding: "12px",
            }}
          >
            ⭐ Avis clients
          </Link>


          {/* Voir le site */}
          <Link
            href="/"
            style={{
              color: "white",
              textDecoration: "none",
              padding: "12px",
            }}
          >
            🌐 Voir le site
          </Link>


          {/* Déconnexion */}
          <LogoutButton />

        </nav>

      </aside>


      {/* Contenu principal */}
      <main
        style={{
          flex: 1,
          padding: "40px",
        }}
      >
        {children}
      </main>

    </div>
  );
}