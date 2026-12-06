import { Manrope, IBM_Plex_Mono } from "next/font/google";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-azit-sans",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-azit-mono",
  display: "swap",
});

export const metadata = {
  title: {
    default: "AZIT — Réseau d’affaires",
    template: "%s | AZIT",
  },
  description:
    "Découvrez les entreprises, explorez les opportunités et développez votre réseau professionnel au Maroc et à l’international.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body className={`${manrope.variable} ${ibmPlexMono.variable}`}>
        <a className="skip-link" href="#main-content">
          Aller au contenu principal
        </a>

        <SiteHeader />

        {children}

        <SiteFooter />
      </body>
    </html>
  );
}
