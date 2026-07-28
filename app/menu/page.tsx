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

export default function MenuPage() {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);

  // Recherche
  const [search, setSearch] = useState("");

  async function loadMenu() {
    try {
      const response = await fetch("/api/admin/menu");
      const data = await response.json();

      if (data.success) {
        setMenuItems(
          data.menuItems.filter(
            (item: MenuItem) => item.available
          )
        );
      }
    } catch (error) {
      console.error(
        "Erreur récupération du menu :",
        error
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadMenu();
  }, []);

  // Filtrer les plats selon la recherche
  const filteredItems = menuItems.filter((item) => {
    const searchText = search.toLowerCase();

    return (
      item.name.toLowerCase().includes(searchText) ||
      item.description.toLowerCase().includes(searchText) ||
      item.category.toLowerCase().includes(searchText)
    );
  });

  // Regrouper les plats filtrés par catégorie
  const categories = Array.from(
    new Set(
      filteredItems.map(
        (item) => item.category
      )
    )
  );

  return (
    <main className="full-menu-page">

      {/* =========================
          HEADER
      ========================= */}
      <section className="full-menu-header">

        <p className="subtitle">
          LE PETIT CHEF
        </p>

        <h1>
          Notre Menu
        </h1>

        <p>
          Découvrez nos plats préparés avec des
          ingrédients frais et beaucoup de passion.
        </p>

      </section>


      {/* =========================
          BARRE DE RECHERCHE
      ========================= */}
      <div
        style={{
          maxWidth: "600px",
          margin: "0 auto 60px",
        }}
      >

        <input
          type="text"
          placeholder="🔍 Rechercher un plat..."
          value={search}
          onChange={(event) =>
            setSearch(event.target.value)
          }
          style={{
            width: "100%",
            padding: "16px 20px",
            border: "1px solid #ddd",
            borderRadius: "10px",
            fontSize: "16px",
            outline: "none",
            background: "white",
          }}
        />

      </div>


      {/* =========================
          CHARGEMENT
      ========================= */}
      {loading && (
        <p
          style={{
            textAlign: "center",
            fontSize: "20px",
          }}
        >
          Chargement du menu...
        </p>
      )}


      {/* =========================
          AUCUN RÉSULTAT
      ========================= */}
      {!loading &&
        filteredItems.length === 0 && (
          <div
            style={{
              textAlign: "center",
              padding: "40px",
            }}
          >

            <h2>
              😔 Aucun plat trouvé
            </h2>

            <p
              style={{
                marginTop: "10px",
                color: "#666",
              }}
            >
              Aucun plat ne correspond à votre recherche.
            </p>

          </div>
        )}


      {/* =========================
          CATÉGORIES
      ========================= */}
      {!loading &&
        categories.map((category) => {

          const categoryItems =
            filteredItems.filter(
              (item) =>
                item.category === category
            );

          return (
            <section
              key={category}
              className="menu-category"
            >

              <h2>
                🍽️ {category}
              </h2>


              <div className="full-menu-grid">

                {categoryItems.map((item) => (

                  <div
                    key={item.id}
                    className="menu-item"
                  >

                    {item.image && (
                      <img
                        src={item.image}
                        alt={item.name}
                      />
                    )}


                    <div>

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

                  </div>

                ))}

              </div>

            </section>
          );
        })}


      {/* =========================
          RETOUR
      ========================= */}
      <div className="menu-back">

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