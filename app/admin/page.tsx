"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type Reservation = {
  id: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  specialRequest?: string | null;
  status: string;
  createdAt: string;
};

type ContactMessage = {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  isRead: boolean;
  createdAt: string;
};

type DashboardStats = {
  totalReservations: number;
  pendingReservations: number;
  totalMessages: number;
  unreadMessages: number;
  totalAdmins: number;
};

export default function AdminDashboard() {
  const [stats, setStats] =
    useState<DashboardStats | null>(null);

  const [reservations, setReservations] =
    useState<Reservation[]>([]);

  const [messages, setMessages] =
    useState<ContactMessage[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const [hasAdmin, setHasAdmin] =
    useState<boolean | null>(null);

  async function loadDashboard() {
    try {
      const response = await fetch(
        "/api/admin/dashboard"
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error ||
            "Erreur de chargement"
        );
      }

      setStats(data.stats);

      setReservations(
        data.latestReservations
      );

      setMessages(
        data.latestMessages
      );

    } catch (error) {
      console.error(error);

      setError(
        "Impossible de charger le Dashboard."
      );

    } finally {
      setLoading(false);
    }
  }

  async function checkAdminStatus() {
    try {
      const response = await fetch(
        "/api/admin/setup/status"
      );

      const data = await response.json();

      if (response.ok) {
        setHasAdmin(data.hasAdmin);
      }

    } catch (error) {
      console.error(
        "Erreur vérification Admin :",
        error
      );
    }
  }

  useEffect(() => {
    loadDashboard();
    checkAdminStatus();
  }, []);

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
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >

        {/* =========================
            TITRE
        ========================= */}

        <h1
  style={{
    color: "#f97316",
    fontSize: "32px",
    fontWeight: "bold",
  }}
>
  Dashboard Admin
</h1>

        <p
          style={{
            color: "#666",
            marginBottom: "35px",
          }}
        >
          Bienvenue dans l'administration de LE PETIT CHEF.
        </p>


        {/* =========================
            CHARGEMENT
        ========================= */}

        {loading && (
          <p>
            Chargement des données...
          </p>
        )}


        {/* =========================
            ERREUR
        ========================= */}

        {error && (
          <div
            style={{
              background: "#fee2e2",
              color: "#b91c1c",
              padding: "20px",
              borderRadius: "10px",
              marginBottom: "30px",
            }}
          >
            {error}
          </div>
        )}


        {!loading &&
          !error &&
          stats && (
            <>

              {/* =========================
                  STATISTIQUES
              ========================= */}

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns:
                    "repeat(auto-fit, minmax(220px, 1fr))",
                  gap: "20px",
                  marginBottom: "40px",
                }}
              >

                <StatCard
                  icon="📅"
                  title="Réservations"
                  number={
                    stats.totalReservations
                  }
                  description="Total des réservations"
                />

                <StatCard
                  icon="⏳"
                  title="En attente"
                  number={
                    stats.pendingReservations
                  }
                  description="Réservations en attente"
                />

                <StatCard
                  icon="💬"
                  title="Messages"
                  number={
                    stats.totalMessages
                  }
                  description="Total des messages"
                />

                <StatCard
                  icon="🔔"
                  title="Messages non lus"
                  number={
                    stats.unreadMessages
                  }
                  description="Messages à consulter"
                />

                <StatCard
                  icon="👥"
                  title="Administrateurs"
                  number={
                    stats.totalAdmins
                  }
                  description="Comptes administrateurs"
                />

              </div>


              {/* =========================
                  SETUP PREMIER ADMIN
              ========================= */}

              {hasAdmin === false && (
                <div
                  style={{
                    background: "white",
                    padding: "30px",
                    borderRadius: "12px",
                    border: "2px solid #f97316",
                    marginBottom: "40px",
                  }}
                >

                  <h2>
                    🔐 Configuration Admin
                  </h2>

                  <p
                    style={{
                      color: "#666",
                      marginTop: "10px",
                    }}
                  >
                    Aucun compte administrateur
                    n'existe encore.
                  </p>

                  <Link
                    href="/admin/setup"
                    style={{
                      display: "inline-block",
                      marginTop: "15px",
                      padding: "12px 18px",
                      background: "#f97316",
                      color: "white",
                      textDecoration: "none",
                      borderRadius: "8px",
                      fontWeight: "bold",
                    }}
                  >
                    🔐 Créer le premier Admin
                  </Link>

                </div>
              )}


              {/* =========================
                  BOUTONS ADMIN
              ========================= */}

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns:
                    "repeat(auto-fit, minmax(250px, 1fr))",
                  gap: "20px",
                  marginBottom: "40px",
                }}
              >

                {/* MESSAGES */}

                <div
                  style={{
                    background: "white",
                    padding: "30px",
                    borderRadius: "12px",
                    border: "1px solid #ddd",
                  }}
                >

                  <h2>
                    💬
                  </h2>

                  <h3
                    style={{
                      marginTop: "10px",
                    }}
                  >
                    Messages
                  </h3>

                  <p
                    style={{
                      color: "#666",
                      marginTop: "10px",
                    }}
                  >
                    Consultez les messages des visiteurs.
                  </p>

                  <Link
                    href="/admin/messages"
                    style={{
                      display: "inline-block",
                      marginTop: "15px",
                      padding: "12px 18px",
                      background: "#f97316",
                      color: "white",
                      textDecoration: "none",
                      borderRadius: "8px",
                      fontWeight: "bold",
                    }}
                  >
                    Voir les messages
                  </Link>

                </div>


                {/* SETTINGS */}

                <div
                  style={{
                    background: "white",
                    padding: "30px",
                    borderRadius: "12px",
                    border: "1px solid #ddd",
                  }}
                >

                  <h2>
                    ⚙️
                  </h2>

                  <h3
                    style={{
                      marginTop: "10px",
                    }}
                  >
                    Administration
                  </h3>

                  <p
                    style={{
                      color: "#666",
                      marginTop: "10px",
                    }}
                  >
                    Gérer les comptes administrateurs.
                  </p>

                  <Link
                    href="/admin/settings"
                    style={{
                      display: "inline-block",
                      marginTop: "15px",
                      padding: "12px 18px",
                      background: "#f97316",
                      color: "white",
                      textDecoration: "none",
                      borderRadius: "8px",
                      fontWeight: "bold",
                    }}
                  >
                    Ouvrir les paramètres
                  </Link>

                </div>

              </div>


              {/* =========================
                  DEUX COLONNES
              ========================= */}

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns:
                    "repeat(auto-fit, minmax(400px, 1fr))",
                  gap: "25px",
                }}
              >

                {/* =========================
                    DERNIÈRES RÉSERVATIONS
                ========================= */}

                <section
                  style={sectionStyle}
                >

                  <div
                    style={sectionHeaderStyle}
                  >

                    <h2>
                      📅 Dernières réservations
                    </h2>

                    <Link
                      href="/admin/reservations"
                      style={linkStyle}
                    >
                      Voir tout
                    </Link>

                  </div>


                  {reservations.length === 0 ? (

                    <p
                      style={{
                        color: "#666",
                      }}
                    >
                      Aucune réservation.
                    </p>

                  ) : (

                    <div
                      style={{
                        display: "grid",
                        gap: "15px",
                      }}
                    >

                      {reservations.map(
                        (reservation) => (

                          <div
                            key={reservation.id}
                            style={itemStyle}
                          >

                            <div>

                              <h3>
                                👤 {reservation.name}
                              </h3>

                              <p
                                style={{
                                  color: "#666",
                                  marginTop: "5px",
                                }}
                              >
                                📅{" "}
                                {reservation.date}
                                {" "}à{" "}
                                {reservation.time}
                              </p>

                              <p
                                style={{
                                  color: "#666",
                                  marginTop: "5px",
                                }}
                              >
                                👥{" "}
                                {reservation.guests}
                                {" "}personne(s)
                              </p>

                            </div>


                            <span
                              style={{
                                ...statusStyle,

                                background:
                                  reservation.status ===
                                  "PENDING"
                                    ? "#fff7ed"
                                    : reservation.status ===
                                      "CONFIRMED"
                                      ? "#dcfce7"
                                      : "#fee2e2",

                                color:
                                  reservation.status ===
                                  "PENDING"
                                    ? "#c2410c"
                                    : reservation.status ===
                                      "CONFIRMED"
                                      ? "#166534"
                                      : "#b91c1c",
                              }}
                            >

                              {reservation.status ===
                              "PENDING"
                                ? "En attente"
                                : reservation.status ===
                                  "CONFIRMED"
                                  ? "Confirmée"
                                  : "Annulée"}

                            </span>

                          </div>

                        )
                      )}

                    </div>

                  )}

                </section>


                {/* =========================
                    DERNIERS MESSAGES
                ========================= */}

                <section
                  style={sectionStyle}
                >

                  <div
                    style={sectionHeaderStyle}
                  >

                    <h2>
                      💬 Derniers messages
                    </h2>

                    <Link
                      href="/admin/messages"
                      style={linkStyle}
                    >
                      Voir tout
                    </Link>

                  </div>


                  {messages.length === 0 ? (

                    <p
                      style={{
                        color: "#666",
                      }}
                    >
                      Aucun message.
                    </p>

                  ) : (

                    <div
                      style={{
                        display: "grid",
                        gap: "15px",
                      }}
                    >

                      {messages.map(
                        (message) => (

                          <div
                            key={message.id}
                            style={{
                              ...itemStyle,

                              borderLeft:
                                message.isRead
                                  ? "4px solid #ddd"
                                  : "4px solid #f97316",
                            }}
                          >

                            <div>

                              <h3>
                                {message.subject}
                              </h3>

                              <p
                                style={{
                                  color: "#666",
                                  marginTop: "5px",
                                }}
                              >
                                👤{" "}
                                {message.name}
                              </p>

                              <p
                                style={{
                                  color: "#999",
                                  fontSize: "14px",
                                  marginTop: "5px",
                                }}
                              >
                                {new Date(
                                  message.createdAt
                                ).toLocaleString(
                                  "fr-FR"
                                )}
                              </p>

                            </div>


                            <span
                              style={{
                                ...statusStyle,

                                background:
                                  message.isRead
                                    ? "#f3f4f6"
                                    : "#fff7ed",

                                color:
                                  message.isRead
                                    ? "#6b7280"
                                    : "#c2410c",
                              }}
                            >

                              {message.isRead
                                ? "Lu"
                                : "Non lu"}

                            </span>

                          </div>

                        )
                      )}

                    </div>

                  )}

                </section>

              </div>

            </>

          )}

      </div>

    </main>
  );
}


// =========================
// COMPOSANT STATISTIQUE
// =========================

function StatCard({
  icon,
  title,
  number,
  description,
}: {
  icon: string;
  title: string;
  number: number;
  description: string;
}) {
  return (
    <div
      style={{
        background: "white",
        padding: "25px",
        borderRadius: "12px",
        border: "1px solid #ddd",
        boxShadow:
          "0 4px 15px rgba(0,0,0,0.05)",
      }}
    >

      <div
        style={{
          fontSize: "35px",
          marginBottom: "10px",
        }}
      >
        {icon}
      </div>

      <h3>
        {title}
      </h3>

      <strong
        style={{
          display: "block",
          fontSize: "36px",
          color: "#f97316",
          marginTop: "10px",
        }}
      >
        {number}
      </strong>

      <p
        style={{
          color: "#666",
          marginTop: "5px",
        }}
      >
        {description}
      </p>

    </div>
  );
}


// =========================
// STYLES
// =========================

const sectionStyle = {
  background: "white",
  padding: "25px",
  borderRadius: "12px",
  border: "1px solid #ddd",
  boxShadow:
    "0 4px 15px rgba(0,0,0,0.05)",
};

const sectionHeaderStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: "15px",
  marginBottom: "20px",
};

const linkStyle = {
  color: "#f97316",
  textDecoration: "none",
  fontWeight: "bold",
};

const itemStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: "15px",
  padding: "15px",
  border: "1px solid #eee",
  borderRadius: "8px",
};

const statusStyle = {
  padding: "6px 10px",
  borderRadius: "20px",
  fontSize: "13px",
  fontWeight: "bold",
  whiteSpace: "nowrap" as const,
};