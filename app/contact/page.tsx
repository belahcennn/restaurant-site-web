"use client";

import { useState } from "react";

export default function ContactPage() {
  const [message, setMessage] = useState("");

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setMessage("Envoi en cours...");

    const form = event.currentTarget;

    const formData = new FormData(form);

    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      subject: formData.get("subject"),
      message: formData.get("message"),
    };

    try {
      const response = await fetch("/api/contact", {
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

        return;
      }

      setMessage(
        "✅ Votre message a été envoyé avec succès !"
      );

      form.reset();

    } catch (error) {
  console.error("Erreur complète :", error);

  setMessage(
    "❌ Impossible d'envoyer le message."
  );
}
  }

  return (
    <main className="contact-page">

      {/* Header */}
      <section className="contact-header">

        <p className="subtitle">
          LE PETIT CHEF
        </p>

        <h1>
          Contactez-nous
        </h1>

        <p>
          Une question, une demande ou une réservation ?
          <br />
          Notre équipe est à votre écoute.
        </p>

      </section>

      {/* Contenu Contact */}
      <section className="contact-container">

        {/* Informations de contact */}
        <div className="contact-info">

          <h2>
            Venez nous rendre visite
          </h2>

          <p>
            Nous sommes heureux de vous accueillir dans notre restaurant
            et de partager avec vous une expérience culinaire exceptionnelle.
          </p>

          {/* Adresse */}
          <div className="contact-detail">

            <span>
              📍
            </span>

            <div>
              <h3>
                Adresse
              </h3>

              <p>
                Marrakech, Maroc
              </p>
            </div>

          </div>

          {/* Téléphone */}
          <div className="contact-detail">

            <span>
              📞
            </span>

            <div>
              <h3>
                Téléphone
              </h3>

              <a href="tel:+212600000000">
                +212 6 00 00 00 00
              </a>
            </div>

          </div>

          {/* Email */}
          <div className="contact-detail">

            <span>
              ✉️
            </span>

            <div>
              <h3>
                Email
              </h3>

              <a href="mailto:contact@lepetitchef.com">
                contact@lepetitchef.com
              </a>
            </div>

          </div>

          {/* Horaires */}
          <div className="contact-detail">

            <span>
              🕒
            </span>

            <div>
              <h3>
                Horaires d'ouverture
              </h3>

              <p>
                Lundi - Dimanche
              </p>

              <p>
                12:00 - 23:00
              </p>
            </div>

          </div>

        </div>

        {/* Formulaire */}
        <div className="contact-form-container">

          <h2>
            Envoyez-nous un message
          </h2>

          <form
            className="contact-form"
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
                placeholder="votre@email.com"
                required
              />
            </label>

            {/* Sujet */}
            <label>
              Sujet

              <input
                type="text"
                name="subject"
                placeholder="Sujet de votre message"
                required
              />
            </label>

            {/* Message */}
            <label>
              Message

              <textarea
                name="message"
                placeholder="Écrivez votre message..."
                rows={6}
                required
              />
            </label>

            {/* Bouton */}
            <button
              type="submit"
              className="primary-button"
            >
              Envoyer le message
            </button>

            {/* Message de succès */}
            {message && (
              <p className="contact-success">
                {message}
              </p>
            )}

          </form>

        </div>

      </section>

      {/* Retour à l'accueil */}
      <div className="contact-back">

        <a
          href="/"
          className="primary-button"
        >
          ← Retour à l'accueil
        </a>

      </div>

    </main>
  );
}