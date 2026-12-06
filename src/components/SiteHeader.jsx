"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import styles from "./SiteHeader.module.css";

const navigation = [
  { href: "/annuaire", label: "Annuaire" },
  { href: "/opportunites", label: "Opportunités" },
  { href: "/a-propos", label: "À propos" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef(null);
  const headerRef = useRef(null);

  function closeMenu() {
    setMenuOpen(false);
  }

  useEffect(() => {
    if (!menuOpen) return;

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    }

    function handlePointerDown(event) {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    }

    const desktopQuery = window.matchMedia("(min-width: 960px)");

    function handleBreakpoint(event) {
      if (event.matches) {
        setMenuOpen(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    desktopQuery.addEventListener("change", handleBreakpoint);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
      desktopQuery.removeEventListener("change", handleBreakpoint);
    };
  }, [menuOpen]);

  function isActive(href) {
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <header className={styles.header} ref={headerRef}>
      <div className={styles.demoBar}>
        <div className="container">
          <p className={styles.demoText}>
            Version de démonstration
            <span className={styles.demoSeparator} aria-hidden="true">
              /
            </span>
            Entreprises et annonces fictives
          </p>
        </div>
      </div>

      <div className={`container ${styles.navigation}`}>
        <Link
          href="/"
          className={styles.brand}
          aria-label="AZIT — Accueil"
          onClick={closeMenu}
        >
          <span className={styles.wordmark}>AZIT</span>
          <span className={styles.brandDivider} aria-hidden="true" />
          <span className={styles.brandDescription}>Réseau d’affaires</span>
        </Link>

        <button
          ref={toggleRef}
          type="button"
          className={styles.menuToggle}
          aria-expanded={menuOpen}
          aria-controls="azit-navigation"
          aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          onClick={() => setMenuOpen((previous) => !previous)}
        >
          <span className={styles.menuToggleLabel}>
            {menuOpen ? "Fermer" : "Menu"}
          </span>

          <span className={styles.menuIcon} aria-hidden="true">
            <span />
            <span />
          </span>
        </button>

        <nav
          id="azit-navigation"
          className={styles.menu}
          data-open={menuOpen}
          aria-label="Navigation principale"
          onBlur={(event) => {
            if (!headerRef.current?.contains(event.relatedTarget)) {
              closeMenu();
            }
          }}
        >
          <ul className={styles.navList}>
            {navigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={styles.navLink}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  onClick={closeMenu}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className={styles.actions}>
            <Link
              href="/connexion"
              className={styles.signIn}
              aria-current={isActive("/connexion") ? "page" : undefined}
              onClick={closeMenu}
            >
              Se connecter
            </Link>

            <Link
              href="/inscription"
              className={styles.joinButton}
              onClick={closeMenu}
            >
              <span>Demander l’adhésion</span>

              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M5 12h14M13 6l6 6-6 6"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="square"
                  strokeLinejoin="miter"
                />
              </svg>
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
