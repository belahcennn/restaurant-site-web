"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function AdminRegisterPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [adminCode, setAdminCode] = useState("");

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setLoading(true);
    setMessage("");

    try {
      const response = await fetch(
        "/api/admin/register",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            name,
            email,
            password,
            adminCode,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.error || "Erreur lors de l'inscription");
        return;
      }

      setMessage(
        "✅ Compte administrateur créé avec succès !"
      );

      setTimeout(() => {
        router.push("/admin/login");
      }, 1500);

    } catch (error) {
      console.error(error);

      setMessage(
        "❌ Une erreur est survenue."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f5f5f5",
        padding: "20px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "500px",
          background: "white",
          padding: "40px",
          borderRadius: "15px",
          boxShadow: "0 5px 25px rgba(0,0,0,0.1)",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            marginBottom: "10px",
          }}
        >
          👨‍💼 Créer un compte Admin
        </h1>

        <p
          style={{
            textAlign: "center",
            color: "#666",
            marginBottom: "30px",
          }}
        >
          Créez votre compte administrateur
        </p>

        <form
          onSubmit={handleSubmit}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "18px",
          }}
        >
          <label>
            Nom complet

            <input
              type="text"
              value={name}
              onChange={(event) =>
                setName(event.target.value)
              }
              required
              style={inputStyle}
              placeholder="Votre nom"
            />
          </label>

          <label>
            Email

            <input
              type="email"
              value={email}
              onChange={(event) =>
                setEmail(event.target.value)
              }
              required
              style={inputStyle}
              placeholder="admin@email.com"
            />
          </label>

          <label>
            Mot de passe

            <input
              type="password"
              value={password}
              onChange={(event) =>
                setPassword(event.target.value)
              }
              required
              minLength={6}
              style={inputStyle}
              placeholder="Minimum 6 caractères"
            />
          </label>

          <label>
            Code d'invitation Admin

            <input
              type="password"
              value={adminCode}
              onChange={(event) =>
                setAdminCode(event.target.value)
              }
              required
              style={inputStyle}
              placeholder="Code admin"
            />
          </label>

          <button
            type="submit"
            disabled={loading}
            style={{
              background: "#f97316",
              color: "white",
              border: "none",
              padding: "14px",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "bold",
              fontSize: "16px",
            }}
          >
            {loading
              ? "Création..."
              : "Créer le compte Admin"}
          </button>

          {message && (
            <p
              style={{
                textAlign: "center",
                padding: "12px",
                background: "#fff7ed",
                borderRadius: "8px",
              }}
            >
              {message}
            </p>
          )}
        </form>

        <div
          style={{
            textAlign: "center",
            marginTop: "25px",
          }}
        >
          <Link
            href="/admin/login"
            style={{
              color: "#f97316",
              textDecoration: "none",
            }}
          >
            ← Retour à la connexion Admin
          </Link>
        </div>
      </div>
    </main>
  );
}

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginTop: "8px",
  border: "1px solid #ddd",
  borderRadius: "6px",
  fontSize: "16px",
};