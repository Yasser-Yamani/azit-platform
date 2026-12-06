import Link from "next/link";
import { notFound } from "next/navigation";
import { companies, getCompanyBySlug } from "@/lib/directory";
import styles from "./profile.module.css";

export function generateStaticParams() {
  return companies.map((company) => ({
    slug: company.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const company = getCompanyBySlug(slug);

  if (!company) {
    return {
      title: "Entreprise introuvable",
    };
  }

  return {
    title: company.name,
    description: company.description,
  };
}

function ArrowIcon({ back = false }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d={back ? "M20 12H4m6-6-6 6 6 6" : "M4 12h16m-6-6 6 6-6 6"}
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

export default async function CompanyProfilePage({ params }) {
  const { slug } = await params;
  const company = getCompanyBySlug(slug);

  if (!company) {
    notFound();
  }

  const relatedCompanies = companies
    .filter(
      (item) => item.slug !== company.slug && item.sector === company.sector,
    )
    .slice(0, 2);

  return (
    <main id="main-content" tabIndex={-1} className={styles.page}>
      <div className="container">
        <nav className={styles.breadcrumb} aria-label="Fil d’Ariane">
          <Link href="/">Accueil</Link>
          <span aria-hidden="true">/</span>
          <Link href="/annuaire">Annuaire</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{company.name}</span>
        </nav>

        <header className={styles.profileHeader}>
          <div className={styles.identity}>
            <span
              className={styles.monogram}
              data-variant={company.variant}
              aria-hidden="true"
            >
              {company.initials}
            </span>

            <div className={styles.identityText}>
              <p className={styles.eyebrow}>{company.sector}</p>
              <h1>{company.name}</h1>
              <p className={styles.location}>{company.city}, Maroc</p>
            </div>
          </div>

          <span className={styles.demoBadge}>Profil de démonstration</span>

          <p className={styles.summary}>{company.description}</p>
        </header>

        <div className={styles.layout}>
          <div className={styles.content}>
            <section
              className={styles.section}
              aria-labelledby="presentation-title"
            >
              <p className={styles.sectionLabel}>01 / Présentation</p>
              <h2 id="presentation-title">L’activité de l’entreprise</h2>
              <p className={styles.overview}>{company.overview}</p>
            </section>

            <section
              className={styles.section}
              aria-labelledby="services-title"
            >
              <p className={styles.sectionLabel}>02 / Prestations</p>
              <h2 id="services-title">Services proposés</h2>

              <ul className={styles.serviceList}>
                {company.services.map((service, index) => (
                  <li key={service}>
                    <span className={styles.serviceNumber} aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>{service}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <aside className={styles.sidebar} aria-label="Informations pratiques">
            <section className={styles.infoPanel}>
              <h2 className={styles.panelTitle}>Repères</h2>

              <dl className={styles.facts}>
                <div>
                  <dt>Secteur</dt>
                  <dd>{company.sector}</dd>
                </div>

                <div>
                  <dt>Ville</dt>
                  <dd>{company.city}</dd>
                </div>

                <div>
                  <dt>Pays</dt>
                  <dd>Maroc</dd>
                </div>

                <div>
                  <dt>Type de fiche</dt>
                  <dd>Exemple fictif</dd>
                </div>
              </dl>

              <Link
                href={{
                  pathname: "/annuaire",
                  query: { secteur: company.sector },
                }}
                className={styles.sectorLink}
              >
                <span>Explorer ce secteur</span>
                <ArrowIcon />
              </Link>
            </section>

            <section
              className={styles.contactPanel}
              aria-labelledby="contact-title"
            >
              <span className={styles.contactLabel}>Prise de contact</span>
              <h2 id="contact-title">Comment joindre l’entreprise ?</h2>

              <p>
                Sur une fiche publiée, cet espace présentera les coordonnées
                renseignées par l’entreprise.
              </p>

              <p className={styles.contactNote}>
                Ce profil étant fictif, aucun numéro ni adresse de contact n’est
                disponible.
              </p>
            </section>
          </aside>
        </div>

        {relatedCompanies.length > 0 && (
          <section
            className={styles.relatedSection}
            aria-labelledby="related-title"
          >
            <div className={styles.relatedHeading}>
              <p className={styles.sectionLabel}>Dans le même secteur</p>
              <h2 id="related-title">Poursuivre votre recherche</h2>
            </div>

            <div className={styles.relatedGrid}>
              {relatedCompanies.map((item) => (
                <article key={item.slug} className={styles.relatedCard}>
                  <div>
                    <p className={styles.relatedLocation}>
                      {item.sector} · {item.city}
                    </p>

                    <h3>
                      <Link
                        href={`/annuaire/${item.slug}`}
                        className={styles.relatedLink}
                      >
                        {item.name}
                        <ArrowIcon />
                      </Link>
                    </h3>

                    <p className={styles.relatedDescription}>
                      {item.description}
                    </p>
                  </div>

                  <span className={styles.relatedBadge}>Démo</span>
                </article>
              ))}
            </div>
          </section>
        )}

        <div className={styles.bottomBar}>
          <Link href="/annuaire" className={styles.backLink}>
            <ArrowIcon back />
            Retour à l’annuaire
          </Link>

          <p>Les informations de cette fiche sont fictives.</p>
        </div>
      </div>
    </main>
  );
}
