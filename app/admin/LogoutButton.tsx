"use client";

export default function LogoutButton() {
  async function logout() {
    try {
      const response = await fetch(
        "/api/admin/logout",
        {
          method: "POST",
        }
      );

      if (!response.ok) {
        alert(
          "Erreur lors de la déconnexion."
        );

        return;
      }

      window.location.href =
        "/admin/login";
    } catch (error) {
      console.error(error);

      alert(
        "Impossible de se déconnecter."
      );
    }
  }

  return (
    <button
      onClick={logout}
      style={{
        marginTop: "30px",
        padding: "12px",
        background: "#dc2626",
        color: "white",
        border: "none",
        borderRadius: "6px",
        cursor: "pointer",
        textAlign: "left",
        width: "100%",
      }}
    >
      🔐 Déconnexion
    </button>
  );
}