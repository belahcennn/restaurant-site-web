"use client";



import { useEffect, useState } from "react";



type Reservation = {

  id: string;

  name: string;

  email: string;

  phone: string;

  date: string;

  time: string;

  guests: number;

  specialRequest: string | null;

  status: "PENDING" | "CONFIRMED" | "CANCELLED";

  createdAt: string;

};



type Statistics = {

  total: number;

  pending: number;

  confirmed: number;

  cancelled: number;

};



export default function ReservationsClient() {

  const [reservations, setReservations] = useState<Reservation[]>([]);



  const [statistics, setStatistics] = useState<Statistics>({

    total: 0,

    pending: 0,

    confirmed: 0,

    cancelled: 0,

  });



  const [loading, setLoading] = useState(true);



  async function loadReservations() {

    try {

      const response = await fetch(

        "/api/admin/reservations"

      );



      const data = await response.json();



      if (!response.ok) {

        throw new Error(

          data.error ||

            "Erreur lors du chargement."

        );

      }



      setReservations(

        data.reservations || []

      );



      setStatistics(

        data.statistics || {

          total: 0,

          pending: 0,

          confirmed: 0,

          cancelled: 0,

        }

      );

    } catch (error) {

      console.error(

        "Erreur chargement réservations :",

        error

      );

    } finally {

      setLoading(false);

    }

  }



  useEffect(() => {

    loadReservations();

  }, []);



  async function updateStatus(

    id: string,

    status:

      | "PENDING"

      | "CONFIRMED"

      | "CANCELLED"

  ) {

    try {

      const response = await fetch(

        `/api/admin/reservations/${id}`,

        {

          method: "PATCH",

          headers: {

            "Content-Type":

              "application/json",

          },

          body: JSON.stringify({

            status,

          }),

        }

      );



      const data =

        await response.json();



      if (!response.ok) {

        alert(

          data.error ||

            "Erreur lors de la modification."

        );



        return;

      }



      await loadReservations();

    } catch (error) {

      console.error(error);



      alert(

        "Impossible de modifier le statut."

      );

    }

  }



  async function deleteReservation(

    id: string

  ) {

    const confirmed =

      window.confirm(

        "Voulez-vous vraiment supprimer cette réservation ?"

      );



    if (!confirmed) {

      return;

    }



    try {

      const response = await fetch(

        `/api/admin/reservations/${id}`,

        {

          method: "DELETE",

        }

      );



      const data =

        await response.json();



      if (!response.ok) {

        alert(

          data.error ||

            "Erreur lors de la suppression."

        );



        return;

      }



      await loadReservations();

    } catch (error) {

      console.error(error);



      alert(

        "Impossible de supprimer la réservation."

      );

    }

  }



  // Déconnexion Admin

  async function logout() {

    try {

      const response = await fetch(

        "/api/admin/logout",

        {

          method: "POST",

        }

      );



      const data =

        await response.json();



      if (!response.ok) {

        alert(

          data.error ||

            "Erreur lors de la déconnexion."

        );



        return;

      }



      window.location.href =

        "/admin/login";

    } catch (error) {

      console.error(error);



      alert(

        "Impossible de se déconnecter."

      );

    }

  }



  



  return (

    <main

      style={{

        padding: "40px",

        maxWidth: "1400px",

        margin: "0 auto",

      }}

    >

      {/* Header */}

      <div

        style={{

          display: "flex",

          justifyContent:

            "space-between",

          alignItems: "center",

          gap: "20px",

          flexWrap: "wrap",

          marginBottom: "30px",

        }}

      >

        <div>

          <h1
  style={{
    fontSize: "32px",
    fontWeight: "bold",
    color: "#f97316",
    marginBottom: "10px",
  }}
>
  📅 Gestion des réservations
</h1>



          <p>

            Gérez facilement toutes les

            réservations de votre restaurant.

          </p>

        </div>



        {/* Bouton Déconnexion */}

        <button

          onClick={logout}

          style={{

            padding: "12px 18px",

            background: "#333",

            color: "white",

            border: "none",

            borderRadius: "8px",

            cursor: "pointer",

            fontWeight: "bold",

          }}

        >

          🔐 Déconnexion

        </button>

      </div>



      {/* Statistiques */}

      <div

        style={{

          display: "grid",

          gridTemplateColumns:

            "repeat(auto-fit, minmax(220px, 1fr))",

          gap: "20px",

          marginBottom: "40px",

        }}

      >

        {/* Total */}

        <div

          style={{

            padding: "25px",

            borderRadius: "12px",

            background: "#f5f5f5",

            border: "1px solid #ddd",

          }}

        >

          <h3>

            📊 Total

          </h3>



          <p

            style={{

              fontSize: "32px",

              fontWeight: "bold",

            }}

          >

            {statistics.total}

          </p>

        </div>



        {/* En attente */}

        <div

          style={{

            padding: "25px",

            borderRadius: "12px",

            background: "#fff3cd",

            border: "1px solid #ffe69c",

          }}

        >

          <h3>

            🟡 En attente

          </h3>



          <p

            style={{

              fontSize: "32px",

              fontWeight: "bold",

            }}

          >

            {statistics.pending}

          </p>

        </div>



        {/* Confirmées */}

        <div

          style={{

            padding: "25px",

            borderRadius: "12px",

            background: "#d1e7dd",

            border: "1px solid #a3cfbb",

          }}

        >

          <h3>

            ✅ Confirmées

          </h3>



          <p

            style={{

              fontSize: "32px",

              fontWeight: "bold",

            }}

          >

            {statistics.confirmed}

          </p>

        </div>



        {/* Annulées */}

        <div

          style={{

            padding: "25px",

            borderRadius: "12px",

            background: "#f8d7da",

            border: "1px solid #f1aeb5",

          }}

        >

          <h3>

            ❌ Annulées

          </h3>



          <p

            style={{

              fontSize: "32px",

              fontWeight: "bold",

            }}

          >

            {statistics.cancelled}

          </p>

        </div>

      </div>



      {/* Liste des réservations */}

      <h2>

        Toutes les réservations

      </h2>



      {reservations.length === 0 ? (

        <p>

          Aucune réservation pour le moment.

        </p>

      ) : (

        <div>

          {reservations.map(

            (reservation) => (

              <div

                key={reservation.id}

                style={{

                  border:

                    "1px solid #ddd",

                  borderRadius:

                    "12px",

                  padding: "25px",

                  marginTop: "20px",

                  background:

                    "white",

                }}

              >

                <h3>

                  {reservation.name}

                </h3>



                <p>

                  📧 {reservation.email}

                </p>



                <p>

                  📞 {reservation.phone}

                </p>



                <p>

                  📅 {reservation.date} à{" "}

                  {reservation.time}

                </p>



                <p>

                  👥 {reservation.guests}{" "}

                  personne(s)

                </p>



                <p>

                  📌 Statut :{" "}

                  <strong>

                    {reservation.status}

                  </strong>

                </p>



                {reservation.specialRequest && (

                  <p>

                    💬 Demande spéciale :{" "}

                    {

                      reservation.specialRequest

                    }

                  </p>

                )}



                {/* Boutons */}

                <div

                  style={{

                    display: "flex",

                    gap: "10px",

                    marginTop: "20px",

                    flexWrap: "wrap",

                  }}

                >

                  <button

                    onClick={() =>

                      updateStatus(

                        reservation.id,

                        "CONFIRMED"

                      )

                    }

                    style={{

                      padding:

                        "10px 15px",

                      background:

                        "green",

                      color: "white",

                      border: "none",

                      borderRadius:

                        "6px",

                      cursor:

                        "pointer",

                    }}

                  >

                    ✅ Confirmer

                  </button>



                  <button

                    onClick={() =>

                      updateStatus(

                        reservation.id,

                        "CANCELLED"

                      )

                    }

                    style={{

                      padding:

                        "10px 15px",

                      background:

                        "red",

                      color: "white",

                      border: "none",

                      borderRadius:

                        "6px",

                      cursor:

                        "pointer",

                    }}

                  >

                    ❌ Annuler

                  </button>



                  <button

                    onClick={() =>

                      updateStatus(

                        reservation.id,

                        "PENDING"

                      )

                    }

                    style={{

                      padding:

                        "10px 15px",

                      background:

                        "orange",

                      color: "white",

                      border: "none",

                      borderRadius:

                        "6px",

                      cursor:

                        "pointer",

                    }}

                  >

                    🟡 En attente

                  </button>



                  <button

                    onClick={() =>

                      deleteReservation(

                        reservation.id

                      )

                    }

                    style={{

                      padding:

                        "10px 15px",

                      background:

                        "#333",

                      color: "white",

                      border: "none",

                      borderRadius:

                        "6px",

                      cursor:

                        "pointer",

                    }}

                  >

                    🗑️ Supprimer

                  </button>

                </div>

              </div>

            )

          )}

        </div>

      )}

    </main>

  );

}