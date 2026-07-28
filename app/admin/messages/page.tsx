"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type ContactMessage = {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  isRead: boolean;
  createdAt: string;
};

export default function AdminMessagesPage() {
  const router = useRouter();

  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Vérification de l'accès Admin
  async function checkAdminAccess() {
    try {
      const response = await fetch("/api/admin/auth/check");

      if (!response.ok) {
        router.replace("/admin/login");
        return false;
      }

      const data = await response.json();

      if (!data.isAdmin) {
        router.replace("/admin/login");
        return false;
      }

      return true;
    } catch (error) {
      console.error("Erreur vérification Admin :", error);

      router.replace("/admin/login");

      return false;
    }
  }

  // Charger les messages
  async function loadMessages() {
    try {
      setLoading(true);
      setError("");

      const response = await fetch("/api/admin/messages");

      if (response.status === 401 || response.status === 403) {
        router.replace("/admin/login");
        return;
      }

      if (!response.ok) {
        throw new Error("Erreur récupération messages");
      }

      const data = await response.json();

      if (data.success) {
        setMessages(data.messages);
      } else {
        setError("Impossible de charger les messages.");
      }
    } catch (error) {
      console.error("Erreur récupération messages :", error);

      setError("❌ Impossible de récupérer les messages.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    async function initializePage() {
      const isAdmin = await checkAdminAccess();

      if (isAdmin) {
        await loadMessages();
      }
    }

    initializePage();
  }, []);

  // Marquer comme lu / non lu
  async function toggleRead(message: ContactMessage) {
    try {
      const response = await fetch(
        `/api/admin/messages/${message.id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            isRead: !message.isRead,
          }),
        }
      );

      if (response.status === 401 || response.status === 403) {
        router.replace("/admin/login");
        return;
      }

      if (!response.ok) {
        throw new Error("Erreur modification message");
      }

      await loadMessages();
    } catch (error) {
      console.error("Erreur modification message :", error);

      setError(
        "❌ Impossible de modifier le statut du message."
      );
    }
  }

  // Supprimer un message
  async function deleteMessage(id: string) {
    const confirmed = window.confirm(
      "Voulez-vous vraiment supprimer ce message ?"
    );

    if (!confirmed) {
      return;
    }

    try {
      const response = await fetch(
        `/api/admin/messages/${id}`,
        {
          method: "DELETE",
        }
      );

      if (response.status === 401 || response.status === 403) {
        router.replace("/admin/login");
        return;
      }

      if (!response.ok) {
        throw new Error("Erreur suppression message");
      }

      await loadMessages();
    } catch (error) {
      console.error("Erreur suppression message :", error);

      setError(
        "❌ Impossible de supprimer le message."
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
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "20px",
            flexWrap: "wrap",
            marginBottom: "10px",
          }}
        >
          <h1
            style={{
              fontSize: "36px",
            }}
          >
            💬 Messages de contact
          </h1>

          <a
            href="/admin"
            style={{
              background: "#f97316",
              color: "white",
              padding: "12px 18px",
              borderRadius: "8px",
              textDecoration: "none",
              fontWeight: "bold",
            }}
          >
            ← Dashboard
          </a>
        </div>

        <p
          style={{
            color: "#666",
            marginBottom: "30px",
          }}
        >
          Consultez les messages envoyés par les visiteurs du site.
        </p>

        {/* Erreur */}
        {error && (
          <div
            style={{
              background: "#fee2e2",
              color: "#991b1b",
              padding: "15px",
              borderRadius: "8px",
              marginBottom: "20px",
              fontWeight: "bold",
            }}
          >
            {error}
          </div>
        )}

        {/* Chargement */}
        {loading ? (
          <div
            style={{
              background: "white",
              padding: "40px",
              borderRadius: "12px",
              textAlign: "center",
            }}
          >
            <p>⏳ Chargement des messages...</p>
          </div>
        ) : messages.length === 0 ? (
          <div
            style={{
              background: "white",
              padding: "40px",
              borderRadius: "12px",
              textAlign: "center",
              border: "1px solid #ddd",
            }}
          >
            <h2>📭 Aucun message</h2>

            <p
              style={{
                marginTop: "10px",
                color: "#666",
              }}
            >
              Aucun visiteur n'a encore envoyé de message.
            </p>
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gap: "20px",
            }}
          >
            {messages.map((message) => (
              <div
                key={message.id}
                style={{
                  background: "white",
                  padding: "25px",
                  borderRadius: "12px",
                  border: message.isRead
                    ? "1px solid #ddd"
                    : "2px solid #f97316",
                  boxShadow:
                    "0 4px 15px rgba(0,0,0,0.05)",
                }}
              >
                {/* En-tête */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    gap: "20px",
                    flexWrap: "wrap",
                  }}
                >
                  <div>
                    <h2
                      style={{
                        marginBottom: "10px",
                      }}
                    >
                      {message.subject}
                    </h2>

                    <p
                      style={{
                        color: "#555",
                        marginBottom: "5px",
                      }}
                    >
                      👤 <strong>{message.name}</strong>
                    </p>

                    <p
                      style={{
                        color: "#555",
                        marginBottom: "5px",
                      }}
                    >
                      ✉️ {message.email}
                    </p>

                    <p
                      style={{
                        color: "#999",
                        fontSize: "14px",
                      }}
                    >
                      📅{" "}
                      {new Date(
                        message.createdAt
                      ).toLocaleString("fr-FR")}
                    </p>
                  </div>

                  <strong
                    style={{
                      color: message.isRead
                        ? "green"
                        : "#f97316",
                    }}
                  >
                    {message.isRead
                      ? "✓ Lu"
                      : "● Non lu"}
                  </strong>
                </div>

                {/* Message */}
                <div
                  style={{
                    marginTop: "20px",
                    padding: "20px",
                    background: "#fffaf5",
                    borderRadius: "8px",
                    lineHeight: "1.7",
                    color: "#333",
                  }}
                >
                  {message.message}
                </div>

                {/* Actions */}
                <div
                  style={{
                    display: "flex",
                    gap: "10px",
                    marginTop: "20px",
                    flexWrap: "wrap",
                  }}
                >
                  <button
                    onClick={() => toggleRead(message)}
                    style={{
                      background: message.isRead
                        ? "#6b7280"
                        : "#16a34a",
                      color: "white",
                      border: "none",
                      padding: "10px 15px",
                      borderRadius: "6px",
                      cursor: "pointer",
                      fontWeight: "bold",
                    }}
                  >
                    {message.isRead
                      ? "↩️ Marquer comme non lu"
                      : "✓ Marquer comme lu"}
                  </button>

                  <button
                    onClick={() =>
                      deleteMessage(message.id)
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
    </main>
  );
}
