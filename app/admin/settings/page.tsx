"use client";

import { useEffect, useState } from "react";

type Admin = {
  id: string;
  name: string;
  email: string;
  role: string;
  createdAt: string;
};

export default function AdminSettingsPage() {
  const [admins, setAdmins] = useState<Admin[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showForm, setShowForm] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [formMessage, setFormMessage] = useState("");
  const [creating, setCreating] = useState(false);

  // =========================
  // CHARGER LES ADMINS
  // =========================

  async function loadAdmins() {
    try {
      setLoading(true);

      const response = await fetch(
        "/api/admin/users"
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error ||
            "Erreur récupération administrateurs"
        );
      }

      setAdmins(data.admins);
      setError("");

    } catch (error) {
      console.error(error);

      setError(
        "Impossible de charger les administrateurs."
      );

    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadAdmins();
  }, []);

  // =========================
  // CRÉER UN ADMIN
  // =========================

  async function handleCreateAdmin(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setCreating(true);
    setFormMessage("");

    try {
      const response = await fetch(
        "/api/admin/users",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            name,
            email,
            password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setFormMessage(
          data.error ||
            "Erreur lors de la création."
        );

        return;
      }

      setFormMessage(
        "✅ Administrateur créé avec succès !"
      );

      setName("");
      setEmail("");
      setPassword("");

      await loadAdmins();

      setTimeout(() => {
        setShowForm(false);
        setFormMessage("");
      }, 1500);

    } catch (error) {
      console.error(error);

      setFormMessage(
        "❌ Une erreur est survenue."
      );

    } finally {
      setCreating(false);
    }
  }

  // =========================
  // SUPPRIMER UN ADMIN
  // =========================

  async function deleteAdmin(
    admin: Admin
  ) {
    const confirmed = window.confirm(
      `Voulez-vous vraiment supprimer l'administrateur ${admin.name} ?`
    );

    if (!confirmed) {
      return;
    }

    try {
      const response = await fetch(
        `/api/admin/users/${admin.id}`,
        {
          method: "DELETE",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(
          data.error ||
            "Erreur lors de la suppression."
        );

        return;
      }

      alert(
        "✅ Administrateur supprimé avec succès."
      );

      await loadAdmins();

    } catch (error) {
      console.error(error);

      alert(
        "❌ Impossible de supprimer cet administrateur."
      );
    }
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#f5f5f5",
        padding: "40px 20px",
      }}
    >
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
        }}
      >

        {/* =========================
            HEADER
        ========================= */}

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "20px",
            flexWrap: "wrap",
            marginBottom: "35px",
          }}
        >
          <div>

            <h1
              style={{
                fontSize: "36px",
                marginBottom: "10px",
              }}
            >
              ⚙️ Administration
            </h1>

            <p
              style={{
                color: "#666",
              }}
            >
              Gestion des comptes administrateurs.
            </p>

          </div>

          {/* BOUTON AJOUTER */}

          <button
            onClick={() =>
              setShowForm(!showForm)
            }
            style={{
              background: "#f97316",
              color: "white",
              border: "none",
              padding: "13px 20px",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "bold",
              fontSize: "15px",
            }}
          >
            {showForm
              ? "✕ Fermer"
              : "➕ Ajouter un administrateur"}
          </button>

        </div>


        {/* =========================
            FORMULAIRE
        ========================= */}

        {showForm && (

          <div
            style={{
              background: "white",
              padding: "30px",
              borderRadius: "12px",
              border: "1px solid #ddd",
              marginBottom: "30px",
            }}
          >

            <h2
              style={{
                marginBottom: "25px",
              }}
            >
              ➕ Nouvel administrateur
            </h2>

            <form
              onSubmit={handleCreateAdmin}
              style={{
                display: "grid",
                gap: "18px",
              }}
            >

              {/* NOM */}

              <label>
                Nom complet

                <input
                  type="text"
                  value={name}
                  onChange={(event) =>
                    setName(event.target.value)
                  }
                  placeholder="Nom de l'administrateur"
                  required
                  style={inputStyle}
                />
              </label>


              {/* EMAIL */}

              <label>
                Email

                <input
                  type="email"
                  value={email}
                  onChange={(event) =>
                    setEmail(event.target.value)
                  }
                  placeholder="admin@email.com"
                  required
                  style={inputStyle}
                />
              </label>


              {/* MOT DE PASSE */}

              <label>
                Mot de passe

                <input
                  type="password"
                  value={password}
                  onChange={(event) =>
                    setPassword(event.target.value)
                  }
                  placeholder="Minimum 6 caractères"
                  minLength={6}
                  required
                  style={inputStyle}
                />
              </label>


              {/* BOUTON CRÉER */}

              <button
                type="submit"
                disabled={creating}
                style={{
                  background: "#16a34a",
                  color: "white",
                  border: "none",
                  padding: "13px",
                  borderRadius: "8px",
                  cursor: "pointer",
                  fontWeight: "bold",
                }}
              >
                {creating
                  ? "Création..."
                  : "Créer le compte Admin"}
              </button>


              {/* MESSAGE */}

              {formMessage && (

                <p
                  style={{
                    padding: "12px",
                    background: "#fff7ed",
                    borderRadius: "8px",
                    textAlign: "center",
                  }}
                >
                  {formMessage}
                </p>

              )}

            </form>

          </div>

        )}


        {/* =========================
            LISTE DES ADMINS
        ========================= */}

        <div
          style={{
            background: "white",
            padding: "30px",
            borderRadius: "12px",
            border: "1px solid #ddd",
          }}
        >

          <h2
            style={{
              marginBottom: "25px",
            }}
          >
            👥 Administrateurs
          </h2>


          {/* CHARGEMENT */}

          {loading && (
            <p>
              Chargement...
            </p>
          )}


          {/* ERREUR */}

          {error && (

            <p
              style={{
                color: "red",
              }}
            >
              {error}
            </p>

          )}


          {/* AUCUN ADMIN */}

          {!loading &&
            !error &&
            admins.length === 0 && (

              <p>
                Aucun administrateur trouvé.
              </p>

            )}


          {/* LISTE */}

          {!loading &&
            !error &&
            admins.length > 0 && (

              <div
                style={{
                  display: "grid",
                  gap: "15px",
                }}
              >

                {admins.map((admin) => (

                  <div
                    key={admin.id}
                    style={{
                      display: "flex",
                      justifyContent:
                        "space-between",
                      alignItems: "center",
                      gap: "20px",
                      padding: "20px",
                      border: "1px solid #eee",
                      borderRadius: "10px",
                      flexWrap: "wrap",
                    }}
                  >

                    {/* INFORMATIONS */}

                    <div>

                      <h3>
                        👤 {admin.name}
                      </h3>

                      <p
                        style={{
                          color: "#666",
                          marginTop: "5px",
                        }}
                      >
                        ✉️ {admin.email}
                      </p>

                      <p
                        style={{
                          color: "#999",
                          fontSize: "14px",
                          marginTop: "5px",
                        }}
                      >
                        Créé le{" "}

                        {new Date(
                          admin.createdAt
                        ).toLocaleDateString(
                          "fr-FR"
                        )}

                      </p>

                    </div>


                    {/* ACTIONS */}

                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "15px",
                        flexWrap: "wrap",
                      }}
                    >

                      <strong
                        style={{
                          color: "#f97316",
                        }}
                      >
                        ADMIN
                      </strong>


                      <button
                        onClick={() =>
                          deleteAdmin(admin)
                        }
                        style={{
                          background: "#dc2626",
                          color: "white",
                          border: "none",
                          padding: "10px 15px",
                          borderRadius: "6px",
                          cursor: "pointer",
                          fontWeight: "bold",
                        }}
                      >
                        🗑️ Supprimer
                      </button>

                    </div>

                  </div>

                ))}

              </div>

            )}

        </div>

      </div>

    </main>
  );
}


// =========================
// STYLE INPUTS
// =========================

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginTop: "8px",
  border: "1px solid #ddd",
  borderRadius: "6px",
  fontSize: "16px",
};