export default function AboutPage() {
  return (
    <main className="about-page">

      {/* En-tête */}
      <section className="about-hero">
        <p className="subtitle">
          LE PETIT CHEF
        </p>

        <h1>
          À propos de nous
        </h1>

        <p>
          Une passion pour la cuisine, le partage et les bons moments.
        </p>
      </section>


      {/* Présentation */}
      <section className="about-introduction">

        <p className="subtitle">
          NOTRE HISTOIRE
        </p>

        <h2>
          La passion de la bonne cuisine
        </h2>

        <p>
          Bienvenue chez <strong>LE PETIT CHEF</strong>, votre restaurant
          dédié à la cuisine savoureuse et aux moments de partage.
        </p>

        <p>
          Nous préparons nos plats avec des ingrédients frais et de qualité,
          sélectionnés avec soin pour vous offrir une expérience culinaire
          unique.
        </p>

        <p>
          Notre équipe travaille chaque jour avec passion afin de vous
          proposer des plats délicieux dans une ambiance chaleureuse
          et conviviale.
        </p>

      </section>


      {/* Valeurs */}
      <section className="about-values">

        <div className="about-section-heading">

          <p className="subtitle">
            NOS VALEURS
          </p>

          <h2>
            Ce qui nous rend uniques
          </h2>

        </div>


        <div className="values-grid">

          {/* Produits frais */}
          <div className="value-card">

            <div className="value-icon">
              🥗
            </div>

            <h3>
              Produits frais
            </h3>

            <p>
              Nous choisissons des ingrédients frais et de qualité
              pour préparer nos plats.
            </p>

          </div>


          {/* Notre passion */}
          <div className="value-card">

            <div className="value-icon">
              👨‍🍳
            </div>

            <h3>
              Notre passion
            </h3>

            <p>
              Chaque plat est préparé avec passion et attention
              par notre équipe.
            </p>

          </div>


          {/* Notre qualité */}
          <div className="value-card">

            <div className="value-icon">
              ❤️
            </div>

            <h3>
              Notre qualité
            </h3>

            <p>
              La satisfaction de nos clients est notre priorité
              chaque jour.
            </p>

          </div>

        </div>

      </section>


      {/* Notre mission */}
      <section className="about-mission">

        <p className="subtitle">
          NOTRE MISSION
        </p>

        <h2>
          Faire de chaque repas un moment spécial
        </h2>

        <p>
          Chez LE PETIT CHEF, nous croyons qu'un repas est bien plus
          qu'un simple plat. C'est un moment de plaisir, de partage
          et de convivialité.
        </p>

        <p>
          Nous sommes heureux de vous accueillir et de partager avec
          vous notre passion pour la cuisine.
        </p>

      </section>


      {/* Boutons centrés */}
      <section className="about-buttons">

        <a
          href="/menu"
          className="primary-button"
        >
          Découvrir notre menu
        </a>

        <a
          href="/contact"
          className="secondary-button"
        >
          Nous contacter
        </a>

      </section>

    </main>
  );
}