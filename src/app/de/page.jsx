import PortfolioPage from "../../components/PortfolioPage";

export const metadata = {
  title: "Milos Mirkovic | Data Analyst & Analytics Engineer (DE)",
  description:
    "Portfolio von Milos Mirkovic, Data Analyst und Analytics Engineer (Power BI, SQL, Python, Microsoft Fabric) mit Frontend-Erfahrung in React und Next.js. Zertifiziert in DP-700, DP-600 und PL-300. Standort Ketsch (Rhein-Neckar), offen für Vor Ort, Hybrid und Remote in Deutschland.",
  alternates: {
    canonical: "/de",
    languages: {
      en: "/",
      de: "/de",
    },
  },
  openGraph: {
    type: "website",
    url: "https://milosmirkovic.dev/de",
    title: "Milos Mirkovic | Data Analyst & Analytics Engineer",
    description:
      "Datenanalyseprojekte, Power BI Dashboards, SQL-Datenmodellierung, Microsoft Fabric Pipelines sowie React/Next.js Webanwendungen.",
    images: ["/og-image.png"],
  },
};

export default function GermanHomePage() {
  return <PortfolioPage lang="de" />;
}
