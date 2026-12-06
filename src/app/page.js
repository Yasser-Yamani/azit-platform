import Link from "next/link";
import styles from "./page.module.css";
import { sectors, cities, getFeaturedCompanies } from "@/lib/directory";
import { opportunities as allOpportunities } from "@/lib/opportunities";
import CustomSelect from "@/components/CustomSelect";

const companies = getFeaturedCompanies();

const opportunities = allOpportunities.slice(0, 2);

function ArrowIcon({ diagonal = false }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d={diagonal ? "M6 18 18 6M6 6h12v12" : "M4 12h16M14 6l6 6-6 6"}
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle
        cx="10.5"
        cy="10.5"
        r="6.5"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path d="m16 16 4.5 4.5" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

/* Abstract network illustration; not a geographic map. */
function NetworkIllustration() {
  // Decorative illustration based on the approved concept.
  // Points and connections do not represent actual member locations.
  const nodes = [
    [353, 70],
    [309, 125],
    [411, 113],
    [383, 153],
    [257, 177],
    [367, 201],
    [303, 229],
    [222, 274],
    [283, 305],
    [225, 344],
    [145, 369],
    [213, 400],
    [91, 444],
  ];

  const connections = [
    [0, 1],
    [0, 2],
    [0, 3],
    [1, 3],
    [1, 4],
    [1, 6],
    [2, 3],
    [3, 5],
    [4, 6],
    [4, 7],
    [5, 6],
    [6, 7],
    [6, 8],
    [7, 8],
    [7, 9],
    [8, 9],
    [9, 10],
    [9, 11],
    [10, 12],
    [11, 12],
  ];

  const ornaments = [
    [485, 54],
    [547, 116],
    [485, 178],
    [547, 240],
    [485, 302],
    [423, 364],
    [547, 364],
    [361, 426],
    [485, 426],
    [423, 488],
    [547, 488],
  ];

  return (
    <div className={styles.network} aria-hidden="true">
      <svg
        className={styles.networkSvg}
        viewBox="0 0 620 560"
        fill="none"
        focusable="false"
      >
        {/* Geometric ornament along the eastern edge */}
        <g stroke="#AD8446" strokeWidth="1" opacity="0.50">
          {ornaments.map(([x, y]) => (
            <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
              <path
                d="
                  M 0 -32
                  L 10 -22
                  L 24 -24
                  L 22 -10
                  L 32 0
                  L 22 10
                  L 24 24
                  L 10 22
                  L 0 32
                  L -10 22
                  L -24 24
                  L -22 10
                  L -32 0
                  L -22 -10
                  L -24 -24
                  L -10 -22
                  Z
                "
              />
              <path d="M32 0h30M0 32v30" />
            </g>
          ))}
        </g>

        {/* Stylized silhouette following the presentation artwork */}
        <path
          d="
            M 354 40
            L 347 45
            L 336 46
            L 332 63
            L 323 82
            L 315 100
            L 303 107
            L 296 119
            L 280 128
            L 263 134
            L 251 145
            L 239 149
            L 233 161
            L 234 175
            L 221 187
            L 215 202
            L 207 210
            L 201 229
            L 202 242
            L 194 257
            L 194 275
            L 185 290
            L 178 311
            L 163 329
            L 149 337
            L 130 340
            L 117 348
            L 112 362
            L 111 379
            L 101 391
            L 91 401
            L 88 416
            L 78 425
            L 75 442
            L 66 455
            L 58 472
            L 47 481
            L 43 497
            L 36 513
            L 33 534
            L 50 534
            L 59 516
            L 74 501
            L 91 487
            L 105 472
            L 151 472
            L 151 433
            L 234 433
            L 237 372
            L 269 351
            L 300 350
            L 327 338
            L 326 320
            L 335 304
            L 345 289
            L 349 275
            L 360 264
            L 377 260
            L 393 252
            L 410 248
            L 419 236
            L 415 225
            L 422 213
            L 425 199
            L 441 195
            L 451 188
            L 466 187
            L 475 176
            L 471 165
            L 473 153
            L 469 141
            L 472 128
            L 466 117
            L 468 103
            L 458 97
            L 450 99
            L 440 92
            L 435 81
            L 429 88
            L 414 91
            L 401 88
            L 388 92
            L 377 88
            L 366 80
            L 361 67
            L 356 61
            Z
          "
          fill="var(--background)"
          stroke="var(--brand)"
          strokeWidth="1.5"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />

        <g className={styles.networkConnections}>
          {connections.map(([from, to]) => (
            <path
              key={`${from}-${to}`}
              d={`M${nodes[from][0]} ${nodes[from][1]} L${nodes[to][0]} ${nodes[to][1]}`}
            />
          ))}
        </g>

        {nodes.map(([cx, cy], index) => (
          <g
            key={`${cx}-${cy}`}
            className={styles.networkNode}
            style={{ "--node-delay": `${index * 220}ms` }}
          >
            <circle
              className={styles.nodeHalo}
              cx={cx}
              cy={cy}
              r={index === 1 || index === 6 ? 12 : 8}
            />

            <circle
              className={styles.nodeCore}
              cx={cx}
              cy={cy}
              r={index === 1 || index === 6 ? 6 : 4}
            />
          </g>
        ))}
      </svg>
    </div>
  );
}

export default function Home() {
  return (
    <main id="main-content" tabIndex={-1} className={styles.page}>
      <section className={styles.hero} aria-labelledby="hero-title">
        <div className={`container ${styles.heroInner}`}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>
              Entreprises · Maroc · International
            </p>

            <h1 id="hero-title" className={styles.heroTitle}>
              Les bonnes connexions.
              <br />
              De nouvelles perspectives.
            </h1>

            <div className={styles.heroRule} aria-hidden="true" />

            <p className={styles.heroDescription}>
              Un fournisseur à trouver, un partenariat à proposer ? Découvrez
              les entreprises et les annonces du réseau AZIT.
            </p>
          </div>

          <NetworkIllustration />

          <form
            action="/annuaire"
            method="GET"
            className={styles.searchPanel}
            role="search"
            aria-label="Rechercher une entreprise"
          >
            <div className={styles.searchField}>
              <label htmlFor="company-search">Que recherchez-vous ?</label>

              <div className={styles.searchInputWrap}>
                <SearchIcon />
                <input
                  id="company-search"
                  name="q"
                  type="search"
                  placeholder="Entreprise, produit ou service"
                  maxLength={150}
                />
              </div>
            </div>

            <div className={styles.searchField}>
              <CustomSelect
                id="sector-search"
                name="secteur"
                label="Secteur"
                defaultValue=""
                options={[
                  { value: "", label: "Tous les secteurs" },
                  ...sectors.map((sector) => ({
                    value: sector,
                    label: sector,
                  })),
                ]}
              />
            </div>

            <div className={styles.searchField}>
              <CustomSelect
                id="city-search"
                name="ville"
                label="Localisation"
                defaultValue=""
                options={[
                  { value: "", label: "Toutes les villes" },
                  ...cities.map((city) => ({
                    value: city,
                    label: city,
                  })),
                ]}
              />
            </div>

            <button type="submit" className={styles.searchButton}>
              <span>Rechercher</span>
              <ArrowIcon />
            </button>
          </form>

          <nav
            className={styles.sectorLinks}
            aria-label="Entreprises par secteur"
          >
            {sectors.map((sector) => (
              <Link
                key={sector}
                href={{
                  pathname: "/annuaire",
                  query: { secteur: sector },
                }}
              >
                {sector}
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <section
        className={`container ${styles.companiesSection}`}
        aria-labelledby="companies-title"
      >
        <div className={styles.sectionHeading}>
          <div>
            <p className={styles.sectionLabel}>L’annuaire</p>
            <h2 id="companies-title">Découvrez les entreprises</h2>
          </div>

          <Link href="/annuaire" className={styles.textLink}>
            Voir l’annuaire
            <ArrowIcon />
          </Link>
        </div>

        <div className={styles.companyGrid}>
          {companies.map((company, index) => (
            <article
              key={company.slug}
              className={styles.companyCard}
              style={{ "--card-index": index }}
            >
              <div className={styles.companyTop}>
                <span
                  className={styles.companyMonogram}
                  data-variant={company.variant}
                  aria-hidden="true"
                >
                  {company.initials}
                </span>

                <span className={styles.demoBadge}>Démo</span>
              </div>

              <p className={styles.companySector}>{company.sector}</p>
              <h3>{company.name}</h3>
              <p className={styles.companyCity}>{company.city}</p>
              <p className={styles.companyDescription}>{company.description}</p>

              <Link
                href={`/annuaire/${company.slug}`}
                className={styles.companyLink}
              >
                <span>
                  Voir le profil
                  <span className="visually-hidden"> de {company.name}</span>
                </span>
                <ArrowIcon diagonal />
              </Link>
            </article>
          ))}
        </div>

        <p className={styles.sampleNote}>
          Ces profils fictifs présentent le fonctionnement de l’annuaire.
        </p>
      </section>

      <section
        className={`container ${styles.opportunitiesSection}`}
        aria-labelledby="opportunities-title"
      >
        <div className={styles.sectionHeading}>
          <div>
            <p className={styles.sectionLabel}>Les annonces</p>
            <h2 id="opportunities-title">Des opportunités à explorer</h2>
          </div>

          <Link href="/opportunites" className={styles.textLink}>
            Toutes les annonces
            <ArrowIcon />
          </Link>
        </div>

        <div className={styles.opportunityList}>
          {opportunities.map((opportunity) => (
            <article key={opportunity.slug} className={styles.opportunityRow}>
              <div className={styles.opportunityType}>
                <span className={styles.demoBadge}>Exemple</span>
                <span>{opportunity.type}</span>
              </div>

              <div className={styles.opportunityContent}>
                <h3>
                  <Link href={`/opportunites/${opportunity.slug}`}>
                    {opportunity.title}
                    <span className={styles.opportunityArrow}>
                      <ArrowIcon diagonal />
                    </span>
                  </Link>
                </h3>
                <p>{opportunity.description}</p>
              </div>

              <p className={styles.opportunityCity}>{opportunity.city}</p>
            </article>
          ))}
        </div>
      </section>

      <section
        className={`container ${styles.joinSection}`}
        aria-labelledby="join-title"
      >
        <p className={styles.sectionLabel}>Rejoindre l’association</p>
        <h2 id="join-title">Vous souhaitez adhérer à AZIT ?</h2>
        <p className={styles.joinDescription}>
          Présentez votre entreprise et désignez un interlocuteur pour les
          démarches d’adhésion. Vous pouvez essayer le formulaire dans cette
          démonstration, sans envoyer de demande.
        </p>

        <Link href="/inscription" className={styles.joinLink}>
          <span>Demander l’adhésion</span>
          <ArrowIcon diagonal />
        </Link>
      </section>
    </main>
  );
}
