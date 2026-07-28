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

export default function AdminMenuPage() {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);

  // Formulaire
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");
  const [category, setCategory] = useState("");

  // Mode modification
  const [editingId, setEditingId] = useState<string | null>(null);

  const [message, setMessage] = useState("");

  // Charger les plats
  async function loadMenu() {
    try {
      const response = await fetch("/api/admin/menu");
      const data = await response.json();

      if (data.success) {
        setMenuItems(data.menuItems);
      }
    } catch (error) {
      console.error("Erreur récupération menu :", error);
      setMessage("❌ Impossible de récupérer les plats.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadMenu();
  }, []);

  // Réinitialiser le formulaire
  function resetForm() {
    setName("");
    setDescription("");
    setPrice("");
    setImage("");
    setCategory("");
    setEditingId(null);
  }

  // Ajouter ou modifier un plat
  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setMessage("");

    try {
      const url = editingId
        ? `/api/admin/menu/${editingId}`
        : "/api/admin/menu";

      const method = editingId ? "PATCH" : "POST";

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          description,
          price: Number(price),
          image: image || null,
          category,
          available: true,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(
          data.error || "Une erreur est survenue."
        );
        return;
      }

      if (editingId) {
        setMessage("✅ Plat modifié avec succès.");
      } else {
        setMessage("✅ Plat ajouté avec succès.");
      }

      resetForm();
      await loadMenu();
    } catch (error) {
      console.error("Erreur :", error);
      setMessage("❌ Erreur serveur.");
    }
  }

  // Préparer la modification
  function handleEdit(item: MenuItem) {
    setEditingId(item.id);
    setName(item.name);
    setDescription(item.description);
    setPrice(String(item.price));
    setImage(item.image || "");
    setCategory(item.category);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  // Supprimer un plat
  async function handleDelete(id: string) {
    const confirmed = window.confirm(
      "Voulez-vous vraiment supprimer ce plat ?"
    );

    if (!confirmed) {
      return;
    }

    try {
      const response = await fetch(
        `/api/admin/menu/${id}`,
        {
          method: "DELETE",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setMessage(
          data.error || "Impossible de supprimer le plat."
        );
        return;
      }

      setMessage("✅ Plat supprimé avec succès.");

      await loadMenu();
    } catch (error) {
      console.error("Erreur suppression :", error);
      setMessage("❌ Erreur serveur.");
    }
  }

  // Modifier la disponibilité
  async function toggleAvailability(item: MenuItem) {
    try {
      const response = await fetch(
        `/api/admin/menu/${item.id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: item.name,
            description: item.description,
            price: item.price,
            image: item.image,
            category: item.category,
            available: !item.available,
          }),
        }
      );

      if (!response.ok) {
        setMessage(
          "❌ Impossible de modifier la disponibilité."
        );
        return;
      }

      setMessage(
        item.available
          ? "⏸️ Plat rendu indisponible."
          : "✅ Plat rendu disponible."
      );

      await loadMenu();
    } catch (error) {
      console.error(
        "Erreur disponibilité :",
        error
      );

      setMessage("❌ Erreur serveur.");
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
        <h1
  style={{
    color: "#f97316",
    fontSize: "32px",
    fontWeight: "bold",
  }}
>
  🍽️ Gestion du menu
</h1>
        <p
          style={{
            color: "#666",
            marginBottom: "30px",
          }}
        >
          Ajoutez et gérez les plats de votre restaurant.
        </p>

        {/* Message */}
        {message && (
          <div
            style={{
              background: "white",
              padding: "15px",
              borderRadius: "8px",
              marginBottom: "20px",
              border: "1px solid #ddd",
              fontWeight: "bold",
            }}
          >
            {message}
          </div>
        )}

        {/* Formulaire */}
        <div
          style={{
            background: "white",
            padding: "30px",
            borderRadius: "12px",
            marginBottom: "40px",
            border: "1px solid #ddd",
          }}
        >
          <h2
            style={{
              marginBottom: "20px",
            }}
          >
            {editingId
              ? "✏️ Modifier le plat"
              : "➕ Ajouter un plat"}
          </h2>

          <form onSubmit={handleSubmit}>
            <div
              style={{
                display: "grid",
                gap: "15px",
              }}
            >
              <input
                type="text"
                placeholder="Nom du plat"
                value={name}
                onChange={(event) =>
                  setName(event.target.value)
                }
                required
                style={inputStyle}
              />

              <textarea
                placeholder="Description du plat"
                value={description}
                onChange={(event) =>
                  setDescription(event.target.value)
                }
                required
                rows={4}
                style={inputStyle}
              />

              <input
                type="number"
                placeholder="Prix en DH"
                value={price}
                onChange={(event) =>
                  setPrice(event.target.value)
                }
                required
                min="0"
                step="0.01"
                style={inputStyle}
              />

              <input
                type="text"
                placeholder="Catégorie : Pizza, Burger, Dessert..."
                value={category}
                onChange={(event) =>
                  setCategory(event.target.value)
                }
                required
                style={inputStyle}
              />

              <input
                type="text"
                placeholder="URL de l'image (optionnel)"
                value={image}
                onChange={(event) =>
                  setImage(event.target.value)
                }
                style={inputStyle}
              />

              <div
                style={{
                  display: "flex",
                  gap: "10px",
                  flexWrap: "wrap",
                }}
              >
                <button
                  type="submit"
                  style={{
                    background: "#f97316",
                    color: "white",
                    border: "none",
                    padding: "14px 20px",
                    borderRadius: "8px",
                    cursor: "pointer",
                    fontSize: "16px",
                    fontWeight: "bold",
                  }}
                >
                  {editingId
                    ? "Modifier le plat"
                    : "Ajouter le plat"}
                </button>

                {editingId && (
                  <button
                    type="button"
                    onClick={resetForm}
                    style={{
                      background: "#6b7280",
                      color: "white",
                      border: "none",
                      padding: "14px 20px",
                      borderRadius: "8px",
                      cursor: "pointer",
                      fontSize: "16px",
                    }}
                  >
                    Annuler
                  </button>
                )}
              </div>
            </div>
          </form>
        </div>

        {/* Liste des plats */}
        <div>
          <h2
            style={{
              marginBottom: "20px",
            }}
          >
            📋 Liste des plats
          </h2>

          {loading ? (
            <p>Chargement...</p>
          ) : menuItems.length === 0 ? (
            <div
              style={{
                background: "white",
                padding: "30px",
                borderRadius: "12px",
                textAlign: "center",
              }}
            >
              Aucun plat ajouté pour le moment.
            </div>
          ) : (
            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit, minmax(250px, 1fr))",
                gap: "20px",
              }}
            >
              {menuItems.map((item) => (
                <div
                  key={item.id}
                  style={{
                    background: "white",
                    padding: "20px",
                    borderRadius: "12px",
                    border: "1px solid #ddd",
                  }}
                >
                  {item.image && (
                    <img
                      src={item.image}
                      alt={item.name}
                      style={{
                        width: "100%",
                        height: "180px",
                        objectFit: "cover",
                        borderRadius: "8px",
                        marginBottom: "15px",
                      }}
                    />
                  )}

                  <h3>{item.name}</h3>

                  <p
                    style={{
                      color: "#666",
                      margin: "10px 0",
                    }}
                  >
                    {item.description}
                  </p>

                  <strong
                    style={{
                      color: "#f97316",
                      fontSize: "20px",
                    }}
                  >
                    {item.price} DH
                  </strong>

                  <p
                    style={{
                      marginTop: "10px",
                      fontSize: "14px",
                    }}
                  >
                    Catégorie : {item.category}
                  </p>

                  <p
                    style={{
                      color: item.available
                        ? "green"
                        : "red",
                      fontWeight: "bold",
                    }}
                  >
                    {item.available
                      ? "Disponible"
                      : "Indisponible"}
                  </p>

                  {/* Actions */}
                  <div
                    style={{
                      display: "flex",
                      gap: "10px",
                      marginTop: "15px",
                      flexWrap: "wrap",
                    }}
                  >
                    <button
                      onClick={() => handleEdit(item)}
                      style={{
                        background: "#2563eb",
                        color: "white",
                        border: "none",
                        padding: "10px 14px",
                        borderRadius: "6px",
                        cursor: "pointer",
                      }}
                    >
                      ✏️ Modifier
                    </button>

                    <button
                      onClick={() =>
                        handleDelete(item.id)
                      }
                      style={{
                        background: "#dc2626",
                        color: "white",
                        border: "none",
                        padding: "10px 14px",
                        borderRadius: "6px",
                        cursor: "pointer",
                      }}
                    >
                      🗑️ Supprimer
                    </button>

                    <button
                      onClick={() =>
                        toggleAvailability(item)
                      }
                      style={{
                        background: item.available
                          ? "#6b7280"
                          : "#16a34a",
                        color: "white",
                        border: "none",
                        padding: "10px 14px",
                        borderRadius: "6px",
                        cursor: "pointer",
                      }}
                    >
                      {item.available
                        ? "⏸️ Indisponible"
                        : "▶️ Disponible"}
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

const inputStyle = {
  width: "100%",
  padding: "12px",
  border: "1px solid #ddd",
  borderRadius: "8px",
  fontSize: "16px",
};