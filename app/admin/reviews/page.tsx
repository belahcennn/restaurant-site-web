"use client";

import { useEffect, useState } from "react";

type Review = {
  id: string;
  name: string;
  rating: number;
  comment: string;
  approved: boolean;
};

export default function AdminReviews() {
  const [reviews, setReviews] = useState<Review[]>([]);

  async function loadReviews() {
    const response = await fetch("/api/admin/reviews");
    const data = await response.json();

    if (data.success) {
      setReviews(data.reviews);
    }
  }

  useEffect(() => {
    loadReviews();
  }, []);

  async function validateReview(id: string) {
    await fetch("/api/admin/reviews", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        id,
        approved: true,
      }),
    });

    loadReviews();
  }

  async function deleteReview(id: string) {
    await fetch("/api/admin/reviews", {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        id,
      }),
    });

    loadReviews();
  }

  return (
    <main
      style={{
        maxWidth: "1000px",
        margin: "0 auto",
      }}
    >
      {/* En-tête */}
      <div
        style={{
          background: "white",
          padding: "30px",
          borderRadius: "12px",
          boxShadow: "0 5px 15px rgba(0,0,0,0.08)",
          marginBottom: "30px",
        }}
      >
        <h1
  style={{
    color: "#f97316",
    fontSize: "32px",
    fontWeight: "bold",
  }}
>
  ⭐ Gestion des avis clients
</h1>

        <p
          style={{
            color: "#666",
            fontSize: "17px",
          }}
        >
          Consultez, validez ou supprimez les avis publiés par vos clients.
        </p>
      </div>

      {/* Statistiques */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))",
          gap: "20px",
          marginBottom: "35px",
        }}
      >
        <div
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "12px",
            textAlign: "center",
          }}
        >
          <h2 style={{ color: "#f97316", fontSize: "40px" }}>
            {reviews.length}
          </h2>

          <p>Total des avis</p>
        </div>

        <div
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "12px",
            textAlign: "center",
          }}
        >
          <h2 style={{ color: "green", fontSize: "40px" }}>
            {reviews.filter((r) => r.approved).length}
          </h2>

          <p>Avis publiés</p>
        </div>

        <div
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "12px",
            textAlign: "center",
          }}
        >
          <h2 style={{ color: "#f97316", fontSize: "40px" }}>
            {reviews.filter((r) => !r.approved).length}
          </h2>

          <p>En attente</p>
        </div>
      </div>

      {reviews.length === 0 && (
        <div
          style={{
            background: "white",
            padding: "40px",
            borderRadius: "12px",
            textAlign: "center",
          }}
        >
          Aucun avis disponible.
        </div>
      )}

      {reviews.map((review) => (
        <div
          key={review.id}
          style={{
            background: "white",
            borderRadius: "12px",
            padding: "25px",
            marginBottom: "20px",
            boxShadow: "0 5px 15px rgba(0,0,0,0.08)",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div>
              <h2>{review.name}</h2>

              <p
                style={{
                  color: "#f97316",
                  fontSize: "20px",
                  marginTop: "5px",
                }}
              >
                {"⭐".repeat(review.rating)}
              </p>
            </div>

            <span
              style={{
                background: review.approved
                  ? "#dcfce7"
                  : "#fff7ed",

                color: review.approved
                  ? "#166534"
                  : "#c2410c",

                padding: "8px 14px",
                borderRadius: "25px",
                fontWeight: "bold",
              }}
            >
              {review.approved
                ? "✅ Publié"
                : "⏳ En attente"}
            </span>
          </div>

          <p
            style={{
              marginTop: "20px",
              color: "#555",
              lineHeight: "28px",
            }}
          >
            {review.comment}
          </p>

          <div
            style={{
              marginTop: "25px",
              display: "flex",
              gap: "15px",
            }}
          >
            {!review.approved && (
              <button
                onClick={() => validateReview(review.id)}
                style={{
                  background: "#16a34a",
                  color: "white",
                  border: "none",
                  padding: "12px 20px",
                  borderRadius: "8px",
                  cursor: "pointer",
                  fontWeight: "bold",
                }}
              >
                ✅ Valider
              </button>
            )}

            <button
              onClick={() => deleteReview(review.id)}
              style={{
                background: "#dc2626",
                color: "white",
                border: "none",
                padding: "12px 20px",
                borderRadius: "8px",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              ❌ Supprimer
            </button>
          </div>
        </div>
      ))}
    </main>
  );
}