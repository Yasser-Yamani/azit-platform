import Link from "next/link";
import styles from "./about.module.css";
import CountUp from "@/components/CountUp";
import AnimatedDisclosure from "@/components/AnimatedDisclosure";

export const metadata = {
  title: "L’association",
};

const figures = [
  {
    value: 138,
    suffix: " ha",
    label: "Superficie de la zone",
  },
  {
    value: 144,
    label: "Unités industrielles",
  },
  {
    value: 35000,
    prefix: "≈ ",
    label: "Emplois permanents, temporaires et saisonniers",
  },
];

const services = [
  {
    number: "01",
    title: "Entretien de la zone",
    description:
      "Coordination de la propreté, de l’entretien des espaces communs " +
      "et de la collecte des déchets.",
  },
  {
    number: "02",
    title: "Sécurité",
    description:
      "Suivi des prestations de sécurité et des équipements " +
      "de vidéosurveillance de la zone.",
  },
  {
    number: "03",
    title: "Accompagnement des adhérents",
    description:
      "Assistance administrative, suivi des demandes et échanges " +
      "avec les interlocuteurs concernés.",
  },
  {
    number: "04",
    title: "Formation",
    description:
      "Organisation de formations et de rencontres pour les équipes " +
      "des entreprises adhérentes.",
  },
  {
    number: "05",
    title: "Représentation",
    description:
      "Dialogue avec les autorités, les administrations et les partenaires " +
      "sur les besoins des entreprises de la zone.",
  },
  {
    number: "06",
    title: "Vie associative",
    description:
      "Assemblées, réunions et rencontres permettant aux adhérents " +
      "de participer aux travaux de l’association.",
  },
];

const projectGroups = [
  {
    title: "Réalisations présentées",
    projects: [
      "Mise à niveau de la zone industrielle de Tanger",
      "Certification ISO 9001:2015",
      "Programme de formation avec la GIZ",
    ],
  },
  {
    title: "Chantiers et démarches présentés",
    projects: [
      "Raccordement au réseau d’évacuation des eaux pluviales",
      "Service de légalisation de documents",
      "Nouvel annuaire de la zone",
      "Programme d’amélioration environnementale CRI-TTA / IFC",
    ],
  },
];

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

export default function AboutPage() {
  return (
    <main id="main-content" tabIndex={-1} className={styles.page}>
      <div className="container">
        <nav className={styles.breadcrumb} aria-label="Fil d’Ariane">
          <Link href="/">Accueil</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">L’association</span>
        </nav>

        <header className={styles.heading}>
          <p className={styles.eyebrow}>
            Association de la Zone Industrielle de Tanger
          </p>

          <h1>Les entreprises de Mghogha réunies depuis 1990.</h1>

          <p className={styles.intro}>
            AZIT accompagne la vie de la zone industrielle : services communs,
            représentation des entreprises et projets d’amélioration de leur
            environnement de travail.
          </p>

          <Link href="/inscription" className={styles.primaryLink}>
            <span>Demander l’adhésion</span>
            <ArrowIcon />
          </Link>
        </header>

        <div className={styles.editorialNote}>
          <span className={styles.noteLabel}>Contenu en préparation</span>
          <p>
            Cette présentation reprend les informations du site existant
            fournies pour la maquette. Les chiffres, les références et
            l’avancement des projets restent à confirmer avec AZIT.
          </p>
        </div>

        <section className={styles.history} aria-labelledby="history-title">
          <div className={styles.sectionHeading}>
            <p className={styles.sectionLabel}>L’origine de l’association</p>
            <h2 id="history-title">
              Organiser les services et porter les besoins des industriels.
            </h2>
          </div>

          <div className={styles.historyCopy}>
            <p>
              Créée en 1990 à l’initiative d’industriels installés à Mghogha,
              sur la route de Tétouan, l’association répond à des difficultés
              partagées : infrastructures, entretien, sécurité et coordination
              des services.
            </p>
            <p>
              Les entreprises se regroupent pour défendre leurs intérêts communs
              et améliorer les conditions de travail dans la zone. Cette mission
              guide les échanges avec les partenaires publics et privés ainsi
              que les projets portés par l’association.
            </p>
          </div>
        </section>

        <section
          className={styles.figuresSection}
          aria-labelledby="figures-title"
        >
          <div className={styles.sectionHeading}>
            <p className={styles.sectionLabel}>La zone industrielle</p>
            <h2 id="figures-title">Mghogha en quelques chiffres</h2>
          </div>

          <dl className={styles.figures}>
            {figures.map((figure) => (
              <div key={figure.label}>
                <dt>{figure.label}</dt>
                <dd>
                  <CountUp
                    value={figure.value}
                    prefix={figure.prefix}
                    suffix={figure.suffix}
                    duration={1800}
                  />
                </dd>
              </div>
            ))}
          </dl>

          <p className={styles.sourceNote}>
            Chiffres repris de la présentation existante ; date de référence à
            préciser.
          </p>
        </section>

        <section
          className={styles.servicesSection}
          aria-labelledby="services-title"
        >
          <div className={styles.sectionHeading}>
            <p className={styles.sectionLabel}>Au quotidien</p>
            <h2 id="services-title">Les services aux adhérents</h2>
          </div>

          <div className={styles.servicesGrid}>
            {services.map((service) => (
              <article key={service.number} className={styles.service}>
                <span className={styles.serviceNumber} aria-hidden="true">
                  {service.number}
                </span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section
          className={styles.projectsSection}
          aria-labelledby="projects-title"
        >
          <div className={styles.sectionHeading}>
            <p className={styles.sectionLabel}>Les projets de la zone</p>
            <h2 id="projects-title">
              Améliorer les équipements et les services
            </h2>
          </div>

          <article className={styles.featuredProject}>
            <div>
              <span className={styles.projectLabel}>FONZID II</span>
              <h3>Requalification de la zone industrielle de Mghogha</h3>
              <p className={styles.projectIntro}>
                La présentation existante décrit un programme d’amélioration des
                infrastructures et de réduction de l’impact environnemental de
                la zone.
              </p>
            </div>

            <AnimatedDisclosure title="Voir les actions prévues">
              <div className={styles.detailsBody}>
                <ul>
                  <li>
                    Création d’un centre de tri et de valorisation des déchets
                    industriels.
                  </li>
                  <li>
                    Installation d’éclairage solaire et de bornes de recharge
                    pour véhicules électriques.
                  </li>
                  <li>
                    Renforcement du contrôle d’accès et de la vidéosurveillance.
                  </li>
                  <li>
                    Réhabilitation des trottoirs, amélioration de la
                    signalisation et aménagement d’espaces verts.
                  </li>
                  <li>
                    Formations sur l’efficacité énergétique et la gestion
                    durable des ressources.
                  </li>
                </ul>

                <p className={styles.sourceNote}>
                  Périmètre et calendrier à confirmer avec l’association.
                </p>
              </div>
            </AnimatedDisclosure>
          </article>

          <div className={styles.projectGroups}>
            {projectGroups.map((group) => (
              <section key={group.title} className={styles.projectGroup}>
                <h3>{group.title}</h3>
                <ul>
                  {group.projects.map((project) => (
                    <li key={project}>{project}</li>
                  ))}
                </ul>
              </section>
            ))}
          </div>

          <p className={styles.sourceNote}>
            Ces références proviennent du contenu existant. Leur statut actuel
            et, le cas échéant, la validité des certifications seront vérifiés
            avant publication.
          </p>
        </section>

        <section
          className={styles.locationSection}
          aria-labelledby="location-title"
        >
          <div className={styles.sectionHeading}>
            <p className={styles.sectionLabel}>À Tanger</p>
            <h2 id="location-title">Une association implantée dans la zone.</h2>
          </div>

          <div className={styles.locationCopy}>
            <p>
              La zone industrielle de Mghogha se situe sur la route de Tétouan.
              Le siège de l’association est installé dans la zone, à proximité
              des entreprises adhérentes.
            </p>
            <Link href="/annuaire" className={styles.secondaryLink}>
              <span>Explorer l’annuaire de démonstration</span>
              <ArrowIcon />
            </Link>
          </div>
        </section>

        <section className={styles.joinSection} aria-labelledby="join-title">
          <div>
            <p className={styles.sectionLabel}>Adhésion</p>
            <h2 id="join-title">Présenter votre entreprise à AZIT</h2>
            <p>
              Consultez les informations demandées pour préparer une demande
              d’adhésion à l’association.
            </p>
          </div>

          <Link href="/inscription" className={styles.primaryLink}>
            <span>Essayer le formulaire</span>
            <ArrowIcon />
          </Link>
        </section>
      </div>
    </main>
  );
}
