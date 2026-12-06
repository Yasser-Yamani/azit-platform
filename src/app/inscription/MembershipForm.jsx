"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./MembershipForm.module.css";

const initialValues = {
  companyName: "",
  sector: "",
  contactName: "",
  email: "",
  phone: "",
  city: "",
  address: "",
  website: "",
  employees: "",
  message: "",
};

const reviewGroups = [
  {
    title: "L’entreprise",
    fields: [
      ["companyName", "Nom de l’entreprise"],
      ["sector", "Secteur d’activité"],
      ["city", "Ville"],
      ["address", "Adresse"],
      ["website", "Site web"],
      ["employees", "Nombre de salariés"],
    ],
  },
  {
    title: "Votre contact",
    fields: [
      ["contactName", "Nom complet"],
      ["email", "Adresse e-mail"],
      ["phone", "Téléphone"],
      ["message", "Message"],
    ],
  },
];

export default function MembershipForm() {
  const [values, setValues] = useState(initialValues);
  const [reviewing, setReviewing] = useState(false);
  const reviewHeadingRef = useRef(null);
  const companyInputRef = useRef(null);
  const returnFocusRef = useRef(false);

  useEffect(() => {
    if (reviewing) {
      reviewHeadingRef.current?.focus();
    } else if (returnFocusRef.current) {
      companyInputRef.current?.focus();
      returnFocusRef.current = false;
    }
  }, [reviewing]);

  function handleChange(event) {
    const { name, value } = event.target;

    // Remove any custom validation message as the field is edited.
    event.target.setCustomValidity("");

    setValues((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function handleReview(event) {
    event.preventDefault();

    const form = event.currentTarget;

    // Native "required" validation accepts spaces; reject those here.
    for (const field of form.elements) {
      if (
        field instanceof HTMLInputElement ||
        field instanceof HTMLTextAreaElement
      ) {
        field.setCustomValidity("");

        if (field.required && !field.value.trim()) {
          field.setCustomValidity("Veuillez renseigner ce champ.");
          field.reportValidity();
          return;
        }
      }
    }

    if (!form.reportValidity()) return;

    setValues((previous) =>
      Object.fromEntries(
        Object.entries(previous).map(([key, value]) => [key, value.trim()]),
      ),
    );

    setReviewing(true);
  }

  function handleEdit() {
    returnFocusRef.current = true;
    setReviewing(false);
  }

  function handleReset() {
    returnFocusRef.current = true;
    setValues({ ...initialValues });
    setReviewing(false);
  }

  if (reviewing) {
    return (
      <section
        className={styles.review}
        aria-labelledby="membership-review-title"
      >
        <div className={styles.reviewHeader}>
          <p className={styles.sectionLabel}>Vérification</p>

          <h2
            id="membership-review-title"
            ref={reviewHeadingRef}
            tabIndex={-1}
            className={styles.reviewTitle}
          >
            Relisez votre demande
          </h2>

          <p>
            Voici les informations saisies. Vous pouvez les modifier avant de
            terminer cet essai.
          </p>
        </div>

        {reviewGroups.map((group) => (
          <section key={group.title} className={styles.reviewGroup}>
            <h3>{group.title}</h3>

            <dl className={styles.reviewDetails}>
              {group.fields.map(([key, label]) => (
                <div key={key}>
                  <dt>{label}</dt>
                  <dd>{values[key] || "Non renseigné"}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}

        <div className={styles.reviewNotice}>
          <strong>Aucune demande n’a été envoyée.</strong>
          <p>
            Cette démonstration s’arrête ici. Aucun compte ni dossier d’adhésion
            n’a été créé.
          </p>
        </div>

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.primaryButton}
            onClick={handleEdit}
          >
            Modifier les informations
            <span aria-hidden="true">↗</span>
          </button>

          <button
            type="button"
            className={styles.secondaryButton}
            onClick={handleReset}
          >
            Effacer et recommencer
          </button>
        </div>
      </section>
    );
  }

  return (
    <form
      className={styles.form}
      onSubmit={handleReview}
      aria-describedby="membership-form-help"
    >
      <p id="membership-form-help" className={styles.formHelp}>
        Les champs marqués d’un astérisque (*) sont obligatoires. Saisissez
        uniquement des informations fictives pour cet essai.
      </p>

      <fieldset className={styles.fieldset}>
        <legend className={styles.legend}>
          <span className={styles.sectionNumber}>01</span>
          L’entreprise
        </legend>

        <div className={styles.fieldGrid}>
          <div className={styles.field}>
            <label htmlFor="membership-company">
              Nom de l’entreprise <span aria-hidden="true">*</span>
            </label>
            <input
              ref={companyInputRef}
              id="membership-company"
              name="companyName"
              type="text"
              value={values.companyName}
              onChange={handleChange}
              autoComplete="off"
              maxLength={120}
              required
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="membership-sector">
              Secteur d’activité <span aria-hidden="true">*</span>
            </label>
            <input
              id="membership-sector"
              name="sector"
              type="text"
              value={values.sector}
              onChange={handleChange}
              placeholder="Ex. : industrie textile"
              autoComplete="off"
              maxLength={100}
              required
            />
          </div>

          <div className={`${styles.field} ${styles.fullWidth}`}>
            <label htmlFor="membership-address">
              Adresse de l’entreprise <span aria-hidden="true">*</span>
            </label>
            <input
              id="membership-address"
              name="address"
              type="text"
              value={values.address}
              onChange={handleChange}
              autoComplete="off"
              maxLength={250}
              required
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="membership-city">Ville</label>
            <input
              id="membership-city"
              name="city"
              type="text"
              value={values.city}
              onChange={handleChange}
              autoComplete="off"
              maxLength={100}
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="membership-employees">Nombre de salariés</label>
            <input
              id="membership-employees"
              name="employees"
              type="number"
              value={values.employees}
              onChange={handleChange}
              min="0"
              step="1"
              inputMode="numeric"
              autoComplete="off"
            />
          </div>

          <div className={`${styles.field} ${styles.fullWidth}`}>
            <label htmlFor="membership-website">Site web</label>
            <input
              id="membership-website"
              name="website"
              type="url"
              value={values.website}
              onChange={handleChange}
              placeholder="https://exemple.com"
              autoComplete="off"
              spellCheck={false}
              maxLength={300}
              aria-describedby="membership-website-help"
            />
            <p id="membership-website-help" className={styles.fieldHint}>
              Si vous renseignez ce champ, indiquez l’adresse complète avec
              https://.
            </p>
          </div>
        </div>
      </fieldset>

      <fieldset className={styles.fieldset}>
        <legend className={styles.legend}>
          <span className={styles.sectionNumber}>02</span>
          Votre contact
        </legend>

        <div className={styles.fieldGrid}>
          <div className={`${styles.field} ${styles.fullWidth}`}>
            <label htmlFor="membership-contact">
              Nom complet <span aria-hidden="true">*</span>
            </label>
            <input
              id="membership-contact"
              name="contactName"
              type="text"
              value={values.contactName}
              onChange={handleChange}
              autoComplete="off"
              maxLength={120}
              required
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="membership-email">
              Adresse e-mail <span aria-hidden="true">*</span>
            </label>
            <input
              id="membership-email"
              name="email"
              type="email"
              value={values.email}
              onChange={handleChange}
              placeholder="contact@example.com"
              autoComplete="off"
              spellCheck={false}
              maxLength={254}
              required
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="membership-phone">
              Téléphone <span aria-hidden="true">*</span>
            </label>
            <input
              id="membership-phone"
              name="phone"
              type="tel"
              value={values.phone}
              onChange={handleChange}
              autoComplete="off"
              maxLength={40}
              required
            />
          </div>

          <div className={`${styles.field} ${styles.fullWidth}`}>
            <label htmlFor="membership-message">Message complémentaire</label>
            <textarea
              id="membership-message"
              name="message"
              value={values.message}
              onChange={handleChange}
              placeholder="Précisez ce que vous souhaitez savoir sur l’adhésion."
              rows={5}
              maxLength={2000}
              aria-describedby="membership-message-help"
            />
            <p id="membership-message-help" className={styles.fieldHint}>
              2 000 caractères maximum.
            </p>
          </div>
        </div>
      </fieldset>

      <div className={styles.formBottom}>
        <p className={styles.privacyNote}>
          Les informations restent dans cette page pendant votre essai. Elles ne
          sont pas envoyées à AZIT.
        </p>

        <button type="submit" className={styles.primaryButton}>
          Vérifier ma demande
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </form>
  );
}
