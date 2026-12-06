import Link from "next/link";
import { notFound } from "next/navigation";
import { opportunities, getOpportunityBySlug } from "@/lib/opportunities";
import { getCompanyBySlug } from "@/lib/directory";
import styles from "./opportunity.module.css";

export function generateStaticParams() {
  return opportunities.map((opportunity) => ({
    slug: opportunity.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const opportunity = getOpportunityBySlug(slug);

  if (!opportunity) {
    return {
      title: "Annonce introuvable",
    };
  }

  return {
    title: opportunity.title,
    description: opportunity.description,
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

export default async function OpportunityPage({ params }) {
  const { slug } = await params;
  const opportunity = getOpportunityBySlug(slug);

  if (!opportunity) {
    notFound();
  }

  const company = getCompanyBySlug(opportunity.companySlug);

  return (
    <main id="main-content" tabIndex={-1} className={styles.page}>
      <div className="container">
        <nav className={styles.breadcrumb} aria-label="Fil d’Ariane">
          <Link href="/">Accueil</Link>
          <span aria-hidden="true">/</span>
          <Link href="/opportunites">Opportunités</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{opportunity.title}</span>
        </nav>

        <header className={styles.heading}>
          <div className={styles.headingLabels}>
            <p className={styles.eyebrow}>{opportunity.type}</p>
            <span className={styles.demoBadge}>Annonce fictive</span>
          </div>

          <h1>{opportunity.title}</h1>
          <p className={styles.summary}>{opportunity.description}</p>

          <dl className={styles.metadata}>
            <div>
              <dt>Secteur</dt>
              <dd>{opportunity.sector}</dd>
            </div>

            <div>
              <dt>Localisation</dt>
              <dd>{opportunity.city}, Maroc</dd>
            </div>

            {company && (
              <div>
                <dt>Entreprise</dt>
                <dd>
                  <Link href={`/annuaire/${company.slug}`}>{company.name}</Link>
                </dd>
              </div>
            )}
          </dl>
        </header>

        <div className={styles.layout}>
          <div className={styles.content}>
            <section className={styles.section} aria-labelledby="context-title">
              <p className={styles.sectionLabel}>01 / Contexte</p>
              <h2 id="context-title">La demande</h2>
              <p className={styles.bodyText}>{opportunity.overview}</p>
            </section>

            <section className={styles.section} aria-labelledby="needs-title">
              <p className={styles.sectionLabel}>02 / Besoins</p>
              <h2 id="needs-title">Prestations recherchées</h2>

              <ul className={styles.needsList}>
                {opportunity.needs.map((need, index) => (
                  <li key={need}>
                    <span className={styles.needNumber} aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>{need}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section
              className={styles.section}
              aria-labelledby="response-title"
            >
              <p className={styles.sectionLabel}>03 / Premier échange</p>
              <h2 id="response-title">Les informations utiles</h2>
              <p className={styles.bodyText}>{opportunity.responseGuidance}</p>
            </section>
          </div>

          <aside
            className={styles.sidebar}
            aria-label="Entreprise et prise de contact"
          >
            {company && (
              <section className={styles.companyPanel}>
                <h2 className={styles.panelTitle}>Entreprise associée</h2>

                <div className={styles.companyIdentity}>
                  <span
                    className={styles.monogram}
                    data-variant={company.variant}
                    aria-hidden="true"
                  >
                    {company.initials}
                  </span>

                  <div>
                    <h3>{company.name}</h3>
                    <p>{company.city}</p>
                  </div>
                </div>

                <p className={styles.companyDescription}>
                  {company.description}
                </p>

                <Link
                  href={`/annuaire/${company.slug}`}
                  className={styles.companyLink}
                >
                  <span>Consulter la fiche</span>
                  <ArrowIcon />
                </Link>
              </section>
            )}

            <section
              className={styles.contactPanel}
              aria-labelledby="reply-title"
            >
              <span className={styles.contactLabel}>Démonstration</span>
              <h2 id="reply-title">Répondre à cette annonce</h2>
              <p>
                Cette annonce est un exemple. Elle ne reçoit pas de réponses et
                ne correspond à aucun appel d’offres en cours.
              </p>
              <p className={styles.contactNote}>
                Les modalités de contact seront définies avant l’ouverture du
                service.
              </p>
            </section>
          </aside>
        </div>

        <div className={styles.bottomBar}>
          <Link href="/opportunites" className={styles.backLink}>
            <ArrowIcon back />
            Retour aux annonces
          </Link>

          <Link
            href={{
              pathname: "/opportunites",
              query: { type: opportunity.type },
            }}
            className={styles.typeLink}
          >
            Annonces du même type
            <ArrowIcon />
          </Link>
        </div>
      </div>
    </main>
  );
}
