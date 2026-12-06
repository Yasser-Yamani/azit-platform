import Link from "next/link";
import MembershipForm from "./MembershipForm";
import styles from "./membership.module.css";

export const metadata = {
  title: "Demande d’adhésion",
};

export default function MembershipPage() {
  return (
    <main id="main-content" tabIndex={-1} className={styles.page}>
      <div className="container">
        <nav className={styles.breadcrumb} aria-label="Fil d’Ariane">
          <Link href="/">Accueil</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Demande d’adhésion</span>
        </nav>

        <header className={styles.heading}>
          <p className={styles.eyebrow}>Rejoindre l’association</p>
          <h1>Demande d’adhésion à AZIT</h1>
          <p className={styles.intro}>
            Présentez votre entreprise et indiquez la personne à contacter pour
            les démarches d’adhésion.
          </p>
        </header>

        <div className={styles.layout}>
          <div className={styles.formColumn}>
            <div className={styles.demoNotice}>
              <span className={styles.noticeLabel}>
                Version de démonstration
              </span>
              <p>
                Utilisez des informations fictives pour essayer le formulaire.
                Vous pourrez relire votre demande, mais aucune donnée ne sera
                envoyée ni enregistrée par AZIT.
              </p>
            </div>

            <MembershipForm />
          </div>

          <aside className={styles.sidebar} aria-label="À savoir">
            <section className={styles.infoPanel}>
              <h2>Préparer votre demande</h2>
              <p>
                Renseignez l’activité et l’adresse de votre entreprise, puis les
                coordonnées de votre interlocuteur.
              </p>
              <p>
                Le site web, le nombre de salariés et le message complémentaire
                sont facultatifs.
              </p>
            </section>

            <section className={styles.processPanel}>
              <p className={styles.panelLabel}>Après la demande</p>
              <h2>Un échange avec l’équipe AZIT</h2>
              <p>
                Le formulaire existant prévoit un suivi par l’équipe de
                l’association pour poursuivre les démarches. Une demande ne vaut
                pas confirmation d’adhésion.
              </p>
              <p className={styles.processNote}>
                Dans cette démonstration, le parcours s’arrête à la vérification
                des informations.
              </p>
            </section>

            <Link href="/a-propos" className={styles.aboutLink}>
              À propos d’AZIT
              <span aria-hidden="true">↗</span>
            </Link>
          </aside>
        </div>
      </div>
    </main>
  );
}
