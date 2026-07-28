import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">

        {/* Logo */}
        <Link href="/" className="navbar-logo">
          LE PETIT CHEF
        </Link>

        {/* Navigation */}
        <div className="navbar-links">

          <Link href="/">
            Accueil
          </Link>

          <Link href="/menu">
            Menu
          </Link>

          <Link href="/about">
            À propos
          </Link>

          <Link href="/reviews">
            ⭐ Avis
          </Link>

          <Link href="/contact">
            Contact
          </Link>

          <Link href="/admin/login">
            🔐 Admin
          </Link>

        </div>

        {/* Bouton Réservation */}
        <Link
          href="/reservation"
          className="reservation-button"
        >
          Réserver une table
        </Link>

      </div>
    </nav>
  );
}