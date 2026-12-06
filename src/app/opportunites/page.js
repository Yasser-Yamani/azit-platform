import { Suspense } from "react";
import Link from "next/link";
import {
  opportunities,
  opportunityTypes,
  filterOpportunities,
} from "@/lib/opportunities";
import { getCompanyBySlug } from "@/lib/directory";
import CustomSelect from "@/components/CustomSelect";
import styles from "./opportunites.module.css";

export const metadata = {
  title: "Annonces et opportunités",
};

const opportunityCities = [
  ...new Set(opportunities.map((opportunity) => opportunity.city)),
].sort((a, b) => a.localeCompare(b, "fr"));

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
        d="M6 18 18 6M6 6h12v12"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="square"
      />
    </svg>
  );
}

function readParam(value, maxLength = 150) {
  const text = Array.isArray(value) ? value[0] : value;

  return typeof text === "string" ? text.trim().slice(0, maxLength) : "";
}

function OpportunitiesLoading() {
  return (
    <div className={styles.loading} role="status">
      <span className={styles.loadingMark} aria-hidden="true" />
      <p>Chargement des annonces…</p>
    </div>
  );
}

async function OpportunityResults({ searchParams }) {
  const params = await searchParams;

  const query = readParam(params?.q);
  const requestedType = readParam(params?.type);
  const requestedCity = readParam(params?.ville);

  const type = opportunityTypes.includes(requestedType) ? requestedType : "";

  const city = opportunityCities.includes(requestedCity) ? requestedCity : "";

  const results = filterOpportunities({ query, type, city });
  const hasFilters = Boolean(query || type || city);
  const formKey = JSON.stringify([query, type, city]);

  return (
    <>
      <form
        key={formKey}
        action="/opportunites"
        method="GET"
        className={styles.filters}
        role="search"
        aria-label="Rechercher une annonce"
      >
        <div className={styles.field}>
          <label htmlFor="opportunity-query">Que recherchez-vous ?</label>
          <input
            id="opportunity-query"
            name="q"
            type="search"
            defaultValue={query}
            placeholder="Transport, emballage, maintenance…"
            maxLength={150}
          />
        </div>

        <div className={styles.field}>
          <CustomSelect
            id="opportunity-type"
            name="type"
            label="Type d’annonce"
            defaultValue={type}
            options={[
              { value: "", label: "Tous les types" },
              ...opportunityTypes.map((item) => ({
                value: item,
                label: item,
              })),
            ]}
          />
        </div>

        <div className={styles.field}>
          <CustomSelect
            id="opportunity-city"
            name="ville"
            label="Localisation"
            defaultValue={city}
            options={[
              { value: "", label: "Toutes les villes" },
              ...opportunityCities.map((item) => ({
                value: item,
                label: item,
              })),
            ]}
          />
        </div>

        <button type="submit" className={styles.searchButton}>
          <span>Rechercher</span>
          <ArrowIcon />
        </button>
      </form>

      <section
        className={styles.results}
        aria-labelledby="opportunity-results-title"
      >
        <div className={styles.resultsHeading}>
          <div>
            <h2 id="opportunity-results-title">
              {results.length}{" "}
              {results.length === 1 ? "annonce trouvée" : "annonces trouvées"}
            </h2>

            <p>
              {hasFilters
                ? "Résultats correspondant aux critères sélectionnés."
                : "Les annonces ci-dessous sont des exemples fictifs."}
            </p>
          </div>

          {hasFilters && (
            <Link href="/opportunites" className={styles.resetLink}>
              Effacer les filtres
            </Link>
          )}
        </div>

        {hasFilters && (
          <ul className={styles.activeFilters} aria-label="Filtres appliqués">
            {query && <li>Recherche : {query}</li>}
            {type && <li>Type : {type}</li>}
            {city && <li>Ville : {city}</li>}
          </ul>
        )}

        {results.length > 0 ? (
          <div className={styles.list}>
            {results.map((opportunity) => {
              const company = getCompanyBySlug(opportunity.companySlug);

              return (
                <article key={opportunity.slug} className={styles.opportunity}>
                  <div className={styles.typeColumn}>
                    <span className={styles.demoBadge}>Exemple</span>
                    <p className={styles.type}>{opportunity.type}</p>
                    <p className={styles.sector}>{opportunity.sector}</p>
                  </div>

                  <div className={styles.content}>
                    <h3>
                      <Link
                        href={`/opportunites/${opportunity.slug}`}
                        className={styles.titleLink}
                      >
                        {opportunity.title}
                        <ArrowIcon />
                      </Link>
                    </h3>

                    <p className={styles.description}>
                      {opportunity.description}
                    </p>

                    {company && (
                      <p className={styles.company}>
                        Entreprise :{" "}
                        <Link href={`/annuaire/${company.slug}`}>
                          {company.name}
                        </Link>
                      </p>
                    )}
                  </div>

                  <div className={styles.locationColumn}>
                    <span className={styles.locationLabel}>Localisation</span>
                    <p>{opportunity.city}</p>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className={styles.empty}>
            <span className={styles.emptyLabel}>Aucun résultat</span>
            <h3>Aucune annonce ne correspond à votre recherche.</h3>
            <p>
              Essayez un autre terme ou retirez un filtre. Cette démonstration
              contient quatre annonces fictives.
            </p>

            <Link href="/opportunites" className={styles.emptyLink}>
              Voir toutes les annonces
              <ArrowIcon />
            </Link>
          </div>
        )}
      </section>
    </>
  );
}

export default function OpportunitiesPage({ searchParams }) {
  return (
    <main id="main-content" tabIndex={-1} className={styles.page}>
      <div className="container">
        <nav className={styles.breadcrumb} aria-label="Fil d’Ariane">
          <Link href="/">Accueil</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Opportunités</span>
        </nav>

        <header className={styles.heading}>
          <p className={styles.eyebrow}>Les annonces du réseau</p>
          <h1>Annonces et opportunités</h1>
          <p className={styles.intro}>
            Consultez les demandes de fournisseurs, les propositions de
            partenariat et les appels d’offres.
          </p>
        </header>

        <Suspense fallback={<OpportunitiesLoading />}>
          <OpportunityResults searchParams={searchParams} />
        </Suspense>

        <p className={styles.demoNote}>
          Ces annonces servent à présenter le fonctionnement du site. Elles ne
          correspondent à aucune demande commerciale réelle.
        </p>
      </div>
    </main>
  );
}
