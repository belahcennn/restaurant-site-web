"use client";

import { useState } from "react";

export default function ReservationPage() {
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Date minimale : aujourd'hui
  const today = new Date().toISOString().split("T")[0];

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setIsLoading(true);
    setMessage("Envoi de la réservation en cours...");

    const form = event.currentTarget;
    const formData = new FormData(form);

    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      date: formData.get("date"),
      time: formData.get("time"),
      guests: formData.get("guests"),
      specialRequest: formData.get("specialRequest"),
    };

    try {
      const response = await fetch("/api/reservation", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        setMessage(
          result.error || "Une erreur est survenue."
        );

        setIsLoading(false);

        return;
      }

      setMessage(
        "✅ Votre demande de réservation a été envoyée avec succès !"
      );

      form.reset();

    } catch (error) {
      console.error(error);

      setMessage(
        "❌ Impossible d'envoyer la réservation."
      );
    }

    setIsLoading(false);
  }

  return (
    <main className="reservation-page">

      <div className="reservation-container">

        {/* Header */}
        <div className="reservation-header">

          <p className="subtitle">
            LE PETIT CHEF
          </p>

          <h1>
            Réserver une table
          </h1>

          <p>
            Réservez votre table et profitez d'une expérience
            culinaire exceptionnelle.
          </p>

        </div>

        {/* Formulaire */}
        <form
          className="reservation-form"
          onSubmit={handleSubmit}
        >

          {/* Nom */}
          <label>
            Nom complet

            <input
              type="text"
              name="name"
              placeholder="Votre nom"
              required
            />
          </label>

          {/* Email */}
          <label>
            Email

            <input
              type="email"
              name="email"
              placeholder="Votre email"
              required
            />
          </label>

          {/* Téléphone */}
          <label>
            Numéro de téléphone

            <input
              type="tel"
              name="phone"
              placeholder="+212 6 00 00 00 00"
              required
            />
          </label>

          {/* Date et heure */}
          <div className="form-row">

            <label>
              Date

              <input
                type="date"
                name="date"
                min={today}
                required
              />
            </label>

            <label>
              Heure

              <input
                type="time"
                name="time"
                required
              />
            </label>

          </div>

          {/* Nombre de personnes */}
          <label>
            Nombre de personnes

            <select
              name="guests"
              required
            >
              <option value="">
                Choisir
              </option>

              <option value="1">
                1 personne
              </option>

              <option value="2">
                2 personnes
              </option>

              <option value="3">
                3 personnes
              </option>

              <option value="4">
                4 personnes
              </option>

              <option value="5">
                5 personnes
              </option>

              <option value="6">
                6 personnes
              </option>

              <option value="7">
                7 personnes
              </option>

              <option value="8">
                8 personnes
              </option>

            </select>
          </label>

          {/* Demande spéciale */}
          <label>
            Message supplémentaire

            <textarea
              name="specialRequest"
              placeholder="Une demande spéciale ?"
              rows={4}
            />

          </label>

          {/* Bouton */}
          <button
            type="submit"
            className="primary-button"
            disabled={isLoading}
          >
            {isLoading
              ? "Envoi en cours..."
              : "Confirmer la réservation"}
          </button>

          {/* Message */}
          {message && (
            <p className="success-message">
              {message}
            </p>
          )}

        </form>

        {/* Retour */}
        <a
          href="/"
          className="back-link"
        >
          ← Retour à l'accueil
        </a>

      </div>

    </main>
  );
}