"use client";

import { useEffect, useState } from "react";

type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string | null;
  category: string;
  available: boolean;
};

export default function Home() {


  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [loadingMenu, setLoadingMenu] = useState(true);


  // Charger les plats depuis la base de données
  useEffect(() => {
    async function loadMenu() {
      try {
        const response = await fetch("/api/admin/menu");

        const data = await response.json();

        if (data.success) {
          const availableItems = data.menuItems.filter(
            (item: MenuItem) => item.available
          );

          setMenuItems(availableItems);
        }
      } catch (error) {
        console.error(
          "Erreur récupération du menu :",
          error
        );
      } finally {
        setLoadingMenu(false);
      }
    }

    loadMenu();
  }, []);

  return (
    <main>


      {/* ================= HERO ================= */}

      <section className="hero">

        <div className="hero-content">

          <p className="subtitle">
            BIENVENUE DANS NOTRE RESTAURANT
          </p>

          <h2>

            Une expérience

            <br />

            <span>
              culinaire exceptionnelle
            </span>

          </h2>

          <p>
            Découvrez une cuisine savoureuse
            préparée avec des ingrédients frais
            et beaucoup de passion.
          </p>

          <div className="hero-buttons">

            <a
              href="/menu"
              className="primary-button"
            >
              Découvrir le menu
            </a>

            <a
              href="/contact"
              className="secondary-button"
            >
              Nous contacter
            </a>

          </div>

        </div>

      </section>


      {/* ================= MENU DYNAMIQUE ================= */}

      <section
        id="menu"
        className="menu-section"
      >

        <p className="subtitle">
          NOTRE MENU
        </p>

        <h2>
          Découvrez nos spécialités
        </h2>


        {/* Chargement */}

        {loadingMenu && (

          <p
            style={{
              textAlign: "center",
              marginTop: "30px",
            }}
          >
            Chargement du menu...
          </p>

        )}


        {/* Aucun plat */}

        {!loadingMenu &&
          menuItems.length === 0 && (

            <p
              style={{
                textAlign: "center",
                marginTop: "30px",
              }}
            >
              Aucun plat disponible pour le moment.
            </p>

          )}


        {/* Plats dynamiques */}

        {!loadingMenu &&
          menuItems.length > 0 && (

            <div className="menu-grid">

              {menuItems
                .slice(0, 6)
                .map((item) => (

                  <div
                    key={item.id}
                    className="menu-card"
                  >

                    {/* Image */}

                    {item.image ? (

                      <img
                        src={item.image}
                        alt={item.name}
                        className="food-image"
                      />

                    ) : (

                      <div
                        className="food-image"
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          background: "#f3f3f3",
                          fontSize: "50px",
                        }}
                      >
                        🍽️
                      </div>

                    )}


                    {/* Informations */}

                    <h3>
                      {item.name}
                    </h3>

                    <p>
                      {item.description}
                    </p>

                    <strong>
                      {item.price} DH
                    </strong>

                  </div>

                ))}

            </div>

          )}


        {/* Bouton voir tout le menu */}

        <div
          style={{
            textAlign: "center",
            marginTop: "30px",
          }}
        >

          <a
            href="/menu"
            className="primary-button"
          >
            Voir tout le menu →
          </a>

        </div>

      </section>


     {/* ================= NOTRE HISTOIRE ================= */}

<section className="restaurant-story">

  <div className="story-image">

    <img
      src="/images/restaurant-exterieur.jpg"
      alt="Extérieur du restaurant LE PETIT CHEF"
    />

  </div>

  <div className="story-content">

    <p className="subtitle">
      NOTRE HISTOIRE
    </p>

    <h2>
      Une passion devenue restaurant
    </h2>

    <p>
      LE PETIT CHEF est né d'une véritable passion pour la cuisine
      et l'envie de partager des plats délicieux préparés avec des
      produits frais et de qualité.
    </p>

    <p>
      Depuis sa création, notre restaurant accueille ses clients dans
      une ambiance chaleureuse et conviviale.
    </p>

    <p>
      Chaque plat est préparé avec soin afin de vous offrir une
      expérience unique autour de la bonne cuisine.
    </p>

    <a
      href="/about"
      className="primary-button"
    >
      Découvrir notre histoire
    </a>

  </div>

</section>

      {/* =========================
    GALERIE
========================= */}

<section className="gallery-section">

  {/* Texte centré */}
  <div className="gallery-header">

    <p className="subtitle">
      NOTRE GALERIE
    </p>

    <h2>
      Découvrez notre univers
    </h2>

    <p>
      Découvrez l'ambiance de notre restaurant,
      notre cuisine et notre passion pour vous offrir
      une expérience unique.
    </p>

  </div>


  {/* Photos */}
  <div className="gallery-grid">

    <div className="gallery-item">
      <img
        src="/gallery/restaurant-interieur.jpg"
        alt="Intérieur du restaurant"
      />
    </div>

    <div className="gallery-item">
      <img
        src="/gallery/chef.jpg"
        alt="Chef en cuisine"
      />
    </div>

    <div className="gallery-item">
      <img
        src="/gallery/dessert.jpg"
        alt="Dessert du restaurant"
      />
    </div>

    <div className="gallery-item">
      <img
        src="/gallery/ambiance.jpg"
        alt="Ambiance du restaurant"
      />
    </div>

  </div>

</section>

      {/* ================= FOOTER ================= */}

      <footer className="footer">

        <div className="footer-container">

          {/* Restaurant */}

          <div className="footer-column">

            <h2>
              LE PETIT CHEF
            </h2>

            <p>
              Une cuisine savoureuse préparée
              avec des ingrédients frais et
              beaucoup de passion.
            </p>

          </div>


          {/* Navigation */}

          <div className="footer-column">

            <h3>
              Navigation
            </h3>

            <a href="/">
              Accueil
            </a>

            <a href="/menu">
              Menu
            </a>

            <a href="#about">
              À propos
            </a>

            <a href="/contact">
              Contact
            </a>

          </div>


          {/* Contact */}

          <div className="footer-column">

            <h3>
              Contactez-nous
            </h3>

            <p>
              📍 Marrakech, Maroc
            </p>

            <p>
              📞 +212 6 00 00 00 00
            </p>

            <p>
              ✉️ contact@lepetitchef.com
            </p>

            <p>
              🕒 Tous les jours : 12:00 - 23:00
            </p>

          </div>

        </div>


        {/* Copyright */}

        <div className="footer-bottom">

          <p>
            © 2026 LE PETIT CHEF -
            Tous droits réservés.
          </p>

        </div>

      </footer>

    </main>
  );
}