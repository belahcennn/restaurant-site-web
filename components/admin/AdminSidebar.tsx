import Link from "next/link";

export default function AdminSidebar() {
  return (
    <aside
      style={{
        position: "fixed",
        left: 0,
        top: 0,
        width: "260px",
        height: "100vh",
        background: "#222",
        color: "white",
        padding: "30px 20px",
        zIndex: 1000,
      }}
    >
      <h2
        style={{
          color: "#f97316",
          marginBottom: "40px",
        }}
      >
        🍽️ LE PETIT CHEF
      </h2>

      <nav
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "15px",
        }}
      >
        <Link href="/admin" style={linkStyle}>
          🏠 Dashboard
        </Link>

        <Link href="/admin/menu" style={linkStyle}>
          🍽️ Menu
        </Link>

        <Link href="/admin/reservations" style={linkStyle}>
          📅 Réservations
        </Link>

        {/* BOUTON MESSAGES */}
        <Link href="/admin/messages" style={linkStyle}>
          ✉️ Messages
        </Link>

        <Link href="/" style={linkStyle}>
          🌐 Voir le site
        </Link>
      </nav>
    </aside>
  );
}

const linkStyle = {
  display: "block",
  color: "white",
  textDecoration: "none",
  padding: "12px 15px",
  borderRadius: "8px",
  background: "#333",
};