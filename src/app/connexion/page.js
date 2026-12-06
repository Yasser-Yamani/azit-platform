import Link from "next/link";
import styles from "./connexion.module.css";

export const metadata = {
  title: "Espace adhérent",
};

function ArrowIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4 12h16m-6-6 6 6-6 6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

export default function MemberAccessPage() {
  return (
    <main id="main-content" tabIndex={-1} className={styles.page}>
      <div className="container">
        <nav className={styles.breadcrumb} aria-label="Fil d’Ariane">
          <Link href="/">Accueil</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Espace adhérent</span>
        </nav>

        <section className={styles.panel} aria-labelledby="access-title">
          <div className={styles.introduction}>
            <p className={styles.eyebrow}>Espace adhérent</p>

            <h1 id="access-title">
              La connexion sera disponible dans une prochaine version.
            </h1>

            <p className={styles.description}>
              Cette démonstration permet de parcourir l’annuaire, de consulter
              les annonces et d’essayer le formulaire d’adhésion. Aucun compte
              utilisateur n’est actif.
            </p>

            <span className={styles.demoBadge}>Version de démonstration</span>
          </div>

          <div className={styles.options}>
            <div className={styles.option}>
              <span className={styles.optionNumber} aria-hidden="true">
                01
              </span>

              <h2>Vous souhaitez rejoindre AZIT ?</h2>
              <p>
                Découvrez les informations demandées pour préparer une demande
                d’adhésion.
              </p>

              <Link href="/inscription" className={styles.primaryLink}>
                <span>Essayer le formulaire</span>
                <ArrowIcon />
              </Link>
            </div>

            <div className={styles.option}>
              <span className={styles.optionNumber} aria-hidden="true">
                02
              </span>

              <h2>Vous cherchez une entreprise ?</h2>
              <p>
                Les profils de démonstration sont consultables sans connexion.
              </p>

              <Link href="/annuaire" className={styles.secondaryLink}>
                <span>Parcourir l’annuaire</span>
                <ArrowIcon />
              </Link>
            </div>
          </div>
        </section>

        <p className={styles.note}>
          Une demande d’adhésion à l’association et un compte d’accès à la
          plateforme sont deux démarches distinctes. Leur articulation sera
          précisée avant l’ouverture du service.
        </p>
      </div>
    </main>
  );
}
