import { Suspense } from "react";
import Link from "next/link";
import { cities, sectors, filterCompanies } from "@/lib/directory";
import CustomSelect from "@/components/CustomSelect";
import styles from "./annuaire.module.css";

export const metadata = {
  title: "Annuaire des entreprises",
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

function DirectoryLoading() {
  return (
    <div className={styles.loading} role="status">
      <span className={styles.loadingMark} aria-hidden="true" />
      <p>Chargement de l’annuaire…</p>
    </div>
  );
}

async function DirectoryResults({ searchParams }) {
  const params = await searchParams;

  const query = readParam(params?.q);
  const requestedSector = readParam(params?.secteur);
  const requestedCity = readParam(params?.ville);

  const sector = sectors.includes(requestedSector) ? requestedSector : "";
  const city = cities.includes(requestedCity) ? requestedCity : "";

  const results = filterCompanies({ query, sector, city });
  const hasFilters = Boolean(query || sector || city);
  const formKey = JSON.stringify([query, sector, city]);

  return (
    <>
      <form
        key={formKey}
        action="/annuaire"
        method="GET"
        className={styles.filters}
        role="search"
        aria-label="Rechercher dans l’annuaire"
      >
        <div className={styles.field}>
          <label htmlFor="directory-query">Que recherchez-vous ?</label>
          <input
            id="directory-query"
            name="q"
            type="search"
            defaultValue={query}
            placeholder="Entreprise, produit ou service"
            maxLength={150}
          />
        </div>

        <div className={styles.field}>
          <CustomSelect
            id="directory-sector"
            name="secteur"
            label="Secteur"
            defaultValue={sector}
            options={[
              { value: "", label: "Tous les secteurs" },
              ...sectors.map((item) => ({
                value: item,
                label: item,
              })),
            ]}
          />
        </div>

        <div className={styles.field}>
          <CustomSelect
            id="directory-city"
            name="ville"
            label="Localisation"
            defaultValue={city}
            options={[
              { value: "", label: "Toutes les villes" },
              ...cities.map((item) => ({
                value: item,
                label: item,
              })),
            ]}
          />
        </div>

        <button type="submit" className={styles.searchButton}>
          Rechercher
          <ArrowIcon />
        </button>
      </form>

      <section
        className={styles.results}
        aria-labelledby="directory-results-title"
      >
        <div className={styles.resultsHeading}>
          <div>
            <h2 id="directory-results-title">
              {results.length}{" "}
              {results.length === 1
                ? "entreprise trouvée"
                : "entreprises trouvées"}
            </h2>

            <p>
              {hasFilters
                ? "Résultats correspondant aux critères sélectionnés."
                : "Parcourez les profils de démonstration."}
            </p>
          </div>

          {hasFilters && (
            <Link href="/annuaire" className={styles.resetLink}>
              Effacer les filtres
            </Link>
          )}
        </div>

        {hasFilters && (
          <ul className={styles.activeFilters} aria-label="Filtres appliqués">
            {query && <li>Recherche : {query}</li>}
            {sector && <li>Secteur : {sector}</li>}
            {city && <li>Ville : {city}</li>}
          </ul>
        )}

        {results.length > 0 ? (
          <div className={styles.grid}>
            {results.map((company) => (
              <article key={company.slug} className={styles.card}>
                <div className={styles.cardTop}>
                  <span
                    className={styles.monogram}
                    data-variant={company.variant}
                    aria-hidden="true"
                  >
                    {company.initials}
                  </span>

                  <span className={styles.demoBadge}>Démo</span>
                </div>

                <p className={styles.sector}>{company.sector}</p>
                <h3>{company.name}</h3>
                <p className={styles.city}>{company.city}</p>
                <p className={styles.description}>{company.description}</p>

                <ul
                  className={styles.services}
                  aria-label={`Activités de ${company.name}`}
                >
                  {company.services.slice(0, 2).map((service) => (
                    <li key={service}>{service}</li>
                  ))}
                </ul>

                <Link
                  href={`/annuaire/${company.slug}`}
                  className={styles.profileLink}
                >
                  <span>
                    Voir le profil
                    <span className="visually-hidden"> de {company.name}</span>
                  </span>
                  <ArrowIcon />
                </Link>
              </article>
            ))}
          </div>
        ) : (
          <div className={styles.empty}>
            <span className={styles.emptyLabel}>Aucun résultat</span>
            <h3>Aucune entreprise ne correspond à cette recherche.</h3>
            <p>
              Essayez un autre mot-clé ou retirez un filtre. Cette démonstration
              contient six profils fictifs.
            </p>

            <Link href="/annuaire" className={styles.emptyLink}>
              Voir toutes les entreprises
              <ArrowIcon />
            </Link>
          </div>
        )}
      </section>
    </>
  );
}

export default function DirectoryPage({ searchParams }) {
  return (
    <main id="main-content" tabIndex={-1} className={styles.page}>
      <div className="container">
        <nav className={styles.breadcrumb} aria-label="Fil d’Ariane">
          <Link href="/">Accueil</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Annuaire</span>
        </nav>

        <header className={styles.heading}>
          <p className={styles.eyebrow}>Le réseau AZIT</p>
          <h1>Annuaire des entreprises</h1>
          <p className={styles.intro}>
            Recherchez une activité, choisissez une ville et consultez les
            services proposés.
          </p>
        </header>

        <Suspense fallback={<DirectoryLoading />}>
          <DirectoryResults searchParams={searchParams} />
        </Suspense>

        <p className={styles.demoNote}>
          Les entreprises présentées sont fictives. Aucun contact commercial
          réel n’est proposé dans cette démonstration.
        </p>
      </div>
    </main>
  );
}
