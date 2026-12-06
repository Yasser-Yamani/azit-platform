import Link from "next/link";
import styles from "./SiteFooter.module.css";

const footerGroups = [
  {
    title: "Explorer",
    links: [
      { href: "/annuaire", label: "Annuaire des entreprises" },
      { href: "/opportunites", label: "Annonces et opportunités" },
      { href: "/a-propos", label: "À propos d’AZIT" },
    ],
  },
  {
    title: "Votre entreprise",
    links: [
      { href: "/inscription", label: "Demander l’adhésion" },
      { href: "/connexion", label: "Se connecter" },
    ],
  },
];

export default function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.main}`}>
        <div className={styles.identity}>
          <Link href="/" className={styles.brand} aria-label="AZIT — Accueil">
            AZIT
          </Link>

          <p className={styles.description}>
            Trouvez une entreprise, consultez ses activités et prenez contact
            pour votre prochain projet.
          </p>

          <span className={styles.region}>Maroc · International</span>
        </div>

        {footerGroups.map((group) => (
          <nav
            key={group.title}
            className={styles.linkGroup}
            aria-label={`${group.title} — Pied de page`}
          >
            <h2 className={styles.groupTitle}>{group.title}</h2>

            <ul className={styles.linkList}>
              {group.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={styles.link}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className={`container ${styles.bottom}`}>
        <p className={styles.edition}>AZIT — Réseau d’affaires</p>

        <p className={styles.demoNote}>
          Démonstration du projet. Les entreprises et les annonces présentées
          sont fictives.
        </p>
      </div>
    </footer>
  );
}
