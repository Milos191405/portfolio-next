export const translations = {
  en: {
    nav: {
      links: [
        { to: "home", label: "Home" },
        { to: "work", label: "Projects" },
        { to: "skills", label: "Skills" },
        { to: "about", label: "About" },
        { to: "contact", label: "Contact" },
      ],
      cvLabel: "Download CV",
      cvFile: "/Milos_Mirkovic_CV_EN.pdf",
      certLabel: "Certificates",
    },
    home: {
      badge: "DATA ANALYST & ANALYTICS ENGINEER",
      firstName: "Milos",
      lastName: "Mirkovic",
      headline: "Power BI • SQL • Python • Microsoft Fabric",
      intro:
        "I work with SQL, Python, Power BI, and Microsoft Fabric to turn messy operational data into clean models and dashboards people actually use. With a background in web development and real warehouse operations, I care most about data accuracy and practical business value.",
      certificationsTitle: "VERIFIED CREDENTIALS & CERTIFICATIONS",
      certifications: [
        {
          code: "DP-700",
          name: "Microsoft Certified: Fabric Data Engineer Associate (DP-700)",
          status: "PASSED",
          inProgress: false,
        },
        {
          code: "DP-600",
          name: "Microsoft Certified: Fabric Analytics Engineer Associate (DP-600)",
          status: "PASSED",
          inProgress: false,
        },
        {
          code: "PL-300",
          name: "Microsoft Certified: Power BI Data Analyst Associate (PL-300)",
          status: "PASSED",
          inProgress: false,
        },
        {
          code: "SQL",
          name: "SQL Data Analyst Associate (DataCamp)",
          status: "CERTIFIED",
          inProgress: false,
        },
      ],
      ctaProjects: "View My Projects",
      ctaContact: "Contact Me",
      location: "Based in Ketsch, Germany",
      availability: "Open to On-site / Hybrid / Remote",
      quote: "“Good decisions start with data you can trust.”",
      quoteSub: "Data Modeling • Quality Checks • Power BI",
    },
    about: {
      heading: "About Me",
      paragraphs: [
        "I’m a Data Analyst and Analytics Engineer with a background in software development and hands-on experience in warehouse operations.",
        "Day to day, I use SQL, Python, Power BI, and Microsoft Fabric to build clean data pipelines, structured Star Schemas, and reports that teams can rely on.",
        "Before moving into data, I worked for three years as a Frontend Developer building React and Next.js applications with PostgreSQL and REST APIs. Earlier in my career, I spent over 20 years in professional tennis as a player, head coach, club manager, and program director, which taught me how to lead teams, organize operations, and measure performance under pressure.",
        "I enjoy working on real operational problems, especially in logistics, supply chain, manufacturing, and energy.",
      ],
      journeyTitle: "My Journey",
      journey: [
        {
          role: "Fabric Data Engineering (DP-700)",
          period: "2026 • Certified (DP-700)",
          desc: "Building data engineering workflows in Microsoft Fabric with Lakehouse and Warehouse architectures, PySpark, Delta Lake, and automated pipelines.",
          icon: "rocket",
        },
        {
          role: "Data Analyst & Analytics Engineer",
          period: "2024 – Present • Certified (DP-600 & PL-300)",
          desc: "Designing Star Schemas, Python ETL scripts, and Power BI dashboards, combining practical warehouse experience with strict data validation.",
          icon: "chart",
        },
        {
          role: "Frontend Developer (Remote)",
          period: "Jan 2022 – Oct 2024 • Kontera SOFT",
          desc: "Built responsive React & Next.js web applications, integrated PostgreSQL/MongoDB databases, and improved performance (+25% Lighthouse).",
          icon: "code",
        },
        {
          role: "Head Coach, Club Manager & Program Director",
          period: "2002 – 2022 • Serbia, China & Germany",
          desc: "Managed club operations, program & tournament organization, and coaching teams across international clubs, founded a private academy, and coached 10+ national youth champions.",
          icon: "trophy",
        },
      ],
    },
    skills: {
      heading: "Skills & Tech Stack",
      subtitle:
        "The tools I use daily to clean data, build relational models, and ship clear BI reports.",
      categories: [
        {
          title: "Data Analytics & BI",
          icon: "chart",
          items: [
            "Power BI",
            "DAX",
            "SQL",
            "PostgreSQL",
            "Python",
            "Pandas",
            "Excel",
          ],
        },
        {
          title: "Fabric & Data Engineering",
          icon: "database",
          items: [
            "Microsoft Fabric",
            "PySpark",
            "Delta Lake",
            "Lakehouse",
            "Data Pipelines",
            "Star Schema & ETL",
          ],
        },
        {
          title: "Software & Web Engineering",
          icon: "code",
          items: [
            "TypeScript",
            "React.js",
            "Next.js",
            "Tailwind CSS",
            "Node.js",
            "REST / GraphQL APIs",
            "Git / GitHub",
          ],
        },
      ],
    },
    work: {
      heading: "Featured Projects",
      subtitle:
        "Selected analytics and data engineering projects built with Python, SQL, and Power BI.",
      otherHeading: "More Data & Analytics Projects",
      featuredProjects: [
        {
          id: "wct",
          name: "Warehouse Control Tower",
          shortDescription:
            "A 3-hall German distribution center simulation with 110,000 orders, a PostgreSQL Bronze/Silver/Gold Star Schema, and a 10-page Power BI Control Tower with ABC slotting, ROI modeling, and a live Next.js showcase.",
          description: [
            "Simulated 3 years of 3-hall warehouse operations in Python: 24,180 storage locations, 37,500 ABB-referenced SKUs, 110,000 orders, and 261,053 capacity-checked picking tasks.",
            "Built a PostgreSQL Medallion pipeline (Bronze, Silver, Gold Star Schema with 4 dimensions and 8 fact tables) that cleaned 4,645 duplicates and 130K+ staging issues.",
            "Created a 10-page Power BI Control Tower (PBIP/TMDL, 115+ DAX measures) with What-If SLA and ROI simulators, single-order tracking, an 86-device 2D fire safety map, and ABC slotting analysis.",
            "Found that transportation (+22.7 h on late orders; 93.3% OTD) is the main SLA bottleneck, identified 27.81% cross-hall picks (2,719 misplaced A-slots vs. 1,580 prime slots), and estimated ~816.6 h / €46.3K in annual savings at 200K scale.",
          ],
          technologies: [
            "Python",
            "PostgreSQL",
            "Power BI",
            "DAX",
            "Next.js",
            "Star Schema",
          ],
          link: "https://warehouse-control-tower-showcase.vercel.app/",
          github: "https://github.com/Milos191405/Warehouse-Control-Tower",
        },
        {
          id: "traffic",
          name: "Traffic Accidents Germany (2011–2025)",
          shortDescription:
            "Python ETL pipeline and 15-year analysis of 37.2M official Destatis road accidents, tracking post-COVID trends, injury rates by road type, and daily seasonality. 2026 time-series ML forecasting is planned once full-year data is out.",
          description: [
            "Processed 15 complete years of official Destatis GENESIS data (table 46241-0002): 37.2M police-recorded accidents across urban, non-urban, and highway roads.",
            "Built a reproducible Python ETL script (prepare_data.py) with automated cross-checks across accident categories and road locations (max diff = 0).",
            "Showed post-COVID stabilization (~2.51M/year in 2023–2025 vs. 2.69M peak in 2019) and found that non-urban roads carry the highest injury rate (14.5% vs. 11.2% urban).",
            "Adjusted monthly totals by calendar days, revealing November (7,317/day) as the highest-risk month and January (6,225/day) below February. Staged 2026 actuals separately as a clean holdout year for upcoming ML forecasting.",
          ],
          technologies: [
            "Python",
            "Pandas",
            "NumPy",
            "Matplotlib",
            "ETL",
            "EDA",
          ],
          link: "#",
          github:
            "https://github.com/Milos191405/Accidents-in-Germany-recorded-by-the-police-2011---2024",
        },
        {
          id: "atp",
          name: "ATP Big 3 Era Analytics (1998–2024)",
          shortDescription:
            "27-season ATP data pipeline transforming 81,831 raw matches into a PostgreSQL Star Schema (142,894 player-match rows) and a 5-page dark-mode Power BI PBIP report on Djokovic, Nadal, and Federer.",
          description: [
            "Cleaned and unified 27 ATP Tour seasons (1998–2024) in Python, turning 81,831 raw matches into 71,447 validated matches across 1,722 players and 1,792 tournaments.",
            "Built the atp_big_3 PostgreSQL Star Schema (142,894 player-match fact rows) with normalized player keys, a match-level Head-to-Head view, and window-function analytics.",
            "Created a 5-page dark-mode Power BI PBIP report (Season Overview, Player Performance, Head to Head, Big 3 Era, and Big 3 Stats) with synced season slicers and custom DAX KPIs.",
            "Tracked all 145 completed Big 3 H2H classics (Djokovic–Nadal 31–26, Djokovic–Federer 27–21, Nadal–Federer 24–16), Grand Slam race trajectories, and surface win rates.",
          ],
          technologies: ["Python", "PostgreSQL", "Power BI", "DAX", "Star Schema"],
          link: "#",
          github: "https://github.com/Milos191405/atp-big3-era-analytics",
        },
        {
          id: "bundesliga",
          name: "Bundesliga 2023/24 Performance Analysis",
          shortDescription:
            "SQL, Python, and Power BI analysis of all 306 Bundesliga matches and 18 clubs, looking at team efficiency, home-vs-away form, and what drove Bayer Leverkusen's unbeaten title run.",
          description: [
            "Analyzed all 306 matches and 18 clubs using SQL and Python (Pandas, Seaborn).",
            "Compared team efficiency with Z-scores and correlation matrices across physical and match metrics.",
            "Built a 6-page Power BI report covering offense, defense, and home-vs-away consistency.",
            "Broke down the key statistical factors behind Bayer Leverkusen's unbeaten title season.",
          ],
          technologies: ["SQL", "Python", "Power BI", "DAX"],
          link: "#",
          github: "https://github.com/Milos191405/Bundesliga-2023-2024",
        },
      ],
      otherProjects: [
        {
          name: "Job Market SQL Analysis",
          shortDescription:
            "SQL analysis of 700k+ data job postings using joins, CTEs, and aggregations to identify top-paying roles, in-demand skills, and optimal skill combinations for Data Analysts.",
          technologies: ["SQL", "Data Analysis"],
          link: "#",
          github:
            "https://github.com/Milos191405/SQL-Job-Analyse/blob/main/README.md",
        },
        {
          name: "House Sales Analysis",
          shortDescription:
            "Exploratory data analysis of King County housing sales in Python (Pandas, Matplotlib, Seaborn) examining price distributions, location effects, and key property features.",
          technologies: ["Python", "Pandas", "Matplotlib"],
          link: "#",
          github:
            "https://github.com/Milos191405/Python-House-properties/blob/main/README.md",
        },
      ],
    },
    contact: {
      heading: "Let's Work Together",
      subtitle:
        "Looking for full-time roles as a Data Analyst, Analytics Engineer, or Microsoft Fabric Data Engineer, and open to select BI consulting projects.",
      services: [
        {
          title: "Full-Time Roles (On-site / Hybrid / Remote)",
          desc: "Available for Data Analyst, Analytics Engineer, and Fabric Data Engineer positions across Germany (Remote, or On-site / Hybrid in Rhein-Neckar).",
          icon: "briefcase",
        },
        {
          title: "Data, BI & Analytics Consulting",
          desc: "Data cleaning, SQL and Fabric modeling, Star Schemas, and Power BI dashboards built for everyday business decisions.",
          icon: "chart",
        },
      ],
      ctaButton: "Send Email",
      ctaLinkedin: "Connect on LinkedIn",
      footer: "Built by Milos Mirkovic • 2026",
    },
  },

  de: {
    nav: {
      links: [
        { to: "home", label: "Start" },
        { to: "work", label: "Projekte" },
        { to: "skills", label: "Skills" },
        { to: "about", label: "Über mich" },
        { to: "contact", label: "Kontakt" },
      ],
      cvLabel: "Lebenslauf",
      cvFile: "/Milos_Mirkovic_CV_DE.pdf",
      certLabel: "Zertifikate",
    },
    home: {
      badge: "DATA ANALYST & ANALYTICS ENGINEER",
      firstName: "Milos",
      lastName: "Mirkovic",
      headline: "Power BI • SQL • Python • Microsoft Fabric",
      intro:
        "Mit SQL, Python, Power BI und Microsoft Fabric mache ich aus unübersichtlichen Betriebsdaten saubere Datenmodelle und Dashboards, mit denen Teams wirklich arbeiten können. Durch meinen Hintergrund in der Webentwicklung und im operativen Lagerbetrieb achte ich besonders auf Datenqualität und praktischen Nutzen.",
      certificationsTitle: "ZERTIFIZIERUNGEN & QUALIFIKATIONEN",
      certifications: [
        {
          code: "DP-700",
          name: "Microsoft Certified: Fabric Data Engineer Associate (DP-700)",
          status: "BESTANDEN",
          inProgress: false,
        },
        {
          code: "DP-600",
          name: "Microsoft Certified: Fabric Analytics Engineer Associate (DP-600)",
          status: "BESTANDEN",
          inProgress: false,
        },
        {
          code: "PL-300",
          name: "Microsoft Certified: Power BI Data Analyst Associate (PL-300)",
          status: "BESTANDEN",
          inProgress: false,
        },
        {
          code: "SQL",
          name: "SQL Data Analyst Associate (DataCamp)",
          status: "ZERTIFIZIERT",
          inProgress: false,
        },
      ],
      ctaProjects: "Projekte ansehen",
      ctaContact: "Kontakt aufnehmen",
      location: "Standort: Ketsch, Deutschland",
      availability: "Offen für Vor Ort / Hybrid / Remote",
      quote: "„Gute Entscheidungen beginnen mit verlässlichen Daten.“",
      quoteSub: "Datenmodellierung • Datenqualität • Power BI",
    },
    about: {
      heading: "Über mich",
      paragraphs: [
        "Ich bin Data Analyst und Analytics Engineer mit Erfahrung in der Softwareentwicklung und im operativen Lagerbetrieb.",
        "Im Alltag arbeite ich mit SQL, Python, Power BI und Microsoft Fabric, um saubere Datenpipelines, verständliche Star-Schemas und verlässliche Berichte aufzubauen.",
        "Vor meinem Wechsel in den Datenbereich habe ich drei Jahre als Frontend-Entwickler an React- und Next.js-Anwendungen mit PostgreSQL und APIs gearbeitet. Davor war ich über 20 Jahre im professionellen Tennissport als Spieler, Cheftrainer, Vereinsmanager und Programmdirektor aktiv. Aus dieser Zeit bringe ich viel Erfahrung in Organisation, Teamführung und Leistungsanalyse mit.",
        "Am liebsten arbeite ich an konkreten operativen Fragestellungen, vor allem in Logistik, Supply Chain, Industrie und Energie.",
      ],
      journeyTitle: "Mein Werdegang",
      journey: [
        {
          role: "Fabric Data Engineering (DP-700)",
          period: "2026 • Zertifiziert (DP-700)",
          desc: "Aufbau von Data-Engineering-Workflows in Microsoft Fabric mit Lakehouse- und Warehouse-Architekturen, PySpark, Delta Lake und automatisierten Pipelines.",
          icon: "rocket",
        },
        {
          role: "Data Analyst & Analytics Engineer",
          period: "2024 – Heute • Zertifiziert (DP-600 & PL-300)",
          desc: "Entwicklung von Star-Schemas, Python-ETL-Skripten und Power BI Dashboards, verbunden mit praktischer Erfahrung aus Lager und Logistik.",
          icon: "chart",
        },
        {
          role: "Frontend-Entwickler (Remote)",
          period: "Jan. 2022 – Okt. 2024 • Kontera SOFT",
          desc: "Entwicklung responsiver React- & Next.js-Webanwendungen, Anbindung an PostgreSQL/MongoDB und Performance-Optimierung (+25 % Lighthouse).",
          icon: "code",
        },
        {
          role: "Cheftrainer, Vereinsmanager & Programmdirektor",
          period: "2002 – 2022 • Serbien, China & Deutschland",
          desc: "Verantwortung für Vereinsmanagement, Programm- und Turnierorganisation sowie Trainerteams im internationalen Umfeld, Aufbau einer eigenen Akademie und Förderung von über 10 nationalen Jugendmeistern.",
          icon: "trophy",
        },
      ],
    },
    skills: {
      heading: "Fähigkeiten & Tech Stack",
      subtitle:
        "Die Werkzeuge, mit denen ich Daten bereinige, Modelle aufbaue und klare BI-Berichte erstelle.",
      categories: [
        {
          title: "Datenanalyse & BI",
          icon: "chart",
          items: [
            "Power BI",
            "DAX",
            "SQL",
            "PostgreSQL",
            "Python",
            "Pandas",
            "Excel",
          ],
        },
        {
          title: "Fabric & Data Engineering",
          icon: "database",
          items: [
            "Microsoft Fabric",
            "PySpark",
            "Delta Lake",
            "Lakehouse",
            "Data Pipelines",
            "Star-Schema & ETL",
          ],
        },
        {
          title: "Software- & Webentwicklung",
          icon: "code",
          items: [
            "TypeScript",
            "React.js",
            "Next.js",
            "Tailwind CSS",
            "Node.js",
            "REST / GraphQL APIs",
            "Git / GitHub",
          ],
        },
      ],
    },
    work: {
      heading: "Ausgewählte Projekte",
      subtitle:
        "Ausgewählte Analytics- und Data-Engineering-Projekte mit Python, SQL und Power BI.",
      otherHeading: "Weitere Data- & Analytics-Projekte",
      featuredProjects: [
        {
          id: "wct",
          name: "Warehouse Control Tower",
          shortDescription:
            "Simulation eines deutschen 3-Hallen-Distributionszentrums mit 110.000 Aufträgen, PostgreSQL Star-Schema (Bronze/Silver/Gold) und 10-seitigem Power BI Control Tower inkl. ABC-Slotting, ROI-Rechner und Next.js-Showcase.",
          description: [
            "3 Jahre Lagerbetrieb in Python simuliert: 24.180 Lagerplätze, 37.500 Artikel auf ABB-Basis, 110.000 Aufträge und 261.053 kapazitätsgeprüfte Kommissionierungen.",
            "PostgreSQL-Medallion-Pipeline (Bronze, Silver, Gold Star-Schema mit 4 Dimensionen und 8 Faktentabellen) aufgebaut und dabei 4.645 Duplikate sowie 130.000+ Staging-Fehler bereinigt.",
            "10-seitigen Power BI Control Tower (PBIP/TMDL, 115+ DAX-Measures) mit What-If-SLA- & ROI-Simulatoren, Einzelauftrags-Tracking, 2D-Brandschutzplan (86 Geräte) und ABC-Slotting erstellt.",
            "Zeigte Transport (+22,7 Std. bei verspäteten Aufträgen; 93,3 % Liefertreue) als Hauptengpass, deckte 27,81 % hallenübergreifende Picks auf und berechnete ~816,6 Std. / ~46,3 T€ jährliches Einsparpotenzial (bei 200K Aufträgen).",
          ],
          technologies: [
            "Python",
            "PostgreSQL",
            "Power BI",
            "DAX",
            "Next.js",
            "Star-Schema",
          ],
          link: "https://warehouse-control-tower-showcase.vercel.app/",
          github: "https://github.com/Milos191405/Warehouse-Control-Tower",
        },
        {
          id: "traffic",
          name: "Verkehrsunfälle Deutschland (2011–2025)",
          shortDescription:
            "Python-ETL-Pipeline und 15-Jahres-Analyse von 37,2 Mio. offiziellen Destatis-Unfalldaten zu Post-COVID-Trends, Verletzungsanteilen nach Ortslage und Saisonalität. Zeitreihen-ML-Prognose für 2026 folgt, sobald die Jahresdaten komplett sind.",
          description: [
            "15 vollständige Jahre offizieller Destatis-GENESIS-Daten verarbeitet (Tabelle 46241-0002): 37,2 Mio. polizeilich erfasste Unfälle innerorts, außerorts und auf Autobahnen.",
            "Reproduzierbares Python-ETL-Skript (prepare_data.py) mit automatischen Gegenprüfungen über alle Unfallkategorien und Ortslagen (max diff = 0).",
            "Post-COVID-Stabilisierung (~2,51 Mio./Jahr in 2023–2025 nach 2,69 Mio.-Hoch 2019) und höchsten Personenschaden-Anteil außerorts (14,5 % vs. 11,2 % innerorts) nachgewiesen.",
            "Monatswerte nach Kalendertagen normalisiert: November (7.317/Tag) liegt an der Spitze, Januar (6.225/Tag) unter Februar. 2026-Daten liegen separat als Holdout-Jahr für die kommende ML-Validierung bereit.",
          ],
          technologies: [
            "Python",
            "Pandas",
            "NumPy",
            "Matplotlib",
            "ETL",
            "EDA",
          ],
          link: "#",
          github:
            "https://github.com/Milos191405/Accidents-in-Germany-recorded-by-the-police-2011---2024",
        },
        {
          id: "atp",
          name: "ATP Big 3 Era Analytics (1998–2024)",
          shortDescription:
            "Datenpipeline über 27 ATP-Saisons (81.831 Roh-Matches) mit PostgreSQL Star-Schema (142.894 Spieler-Match-Zeilen) und einem 5-seitigen Dark-Mode Power BI PBIP Bericht zu Djokovic, Nadal und Federer.",
          description: [
            "27 ATP-Saisons (1998–2024) in Python bereinigt und vereinheitlicht: 71.447 validierte Matches aus 81.831 Rohdaten über 1.722 Spieler und 1.792 Turnierausgaben.",
            "PostgreSQL Star-Schema (atp_big_3, 142.894 Fakt-Zeilen) mit normalisierten Spielerschlüsseln, Head-to-Head-View und analytischen SQL-Window-Functions aufgebaut.",
            "5-seitigen Dark-Mode Power BI PBIP Bericht erstellt (Season Overview, Player Performance, Head to Head, Big 3 Era, Big 3 Stats) inkl. synchronisierter Slicer und eigener DAX-KPIs.",
            "Alle 145 abgeschlossenen Big-3-Duelle (Djokovic–Nadal 31–26, Djokovic–Federer 27–21, Nadal–Federer 24–16), das Grand-Slam-Rennen und Belag-Siegquoten ausgewertet.",
          ],
          technologies: ["Python", "PostgreSQL", "Power BI", "DAX", "Star-Schema"],
          link: "#",
          github: "https://github.com/Milos191405/atp-big3-era-analytics",
        },
        {
          id: "bundesliga",
          name: "Bundesliga 2023/24 Performance-Analyse",
          shortDescription:
            "SQL-, Python- und Power-BI-Analyse aller 306 Bundesliga-Spiele und 18 Vereine zu Team-Effizienz, Heim-/Auswärtsform und Bayer Leverkusens ungeschlagener Meistersaison.",
          description: [
            "Alle 306 Spiele und 18 Vereine mit SQL und Python (Pandas, Seaborn) ausgewertet.",
            "Team-Effizienz über Z-Scores und Korrelationsmatrizen für Spiel- und Laufdaten verglichen.",
            "6-seitigen Power-BI-Bericht zu Offensive, Defensive und Heim-/Auswärtskonstanz aufgebaut.",
            "Die wichtigsten statistischen Faktoren hinter Bayer Leverkusens ungeschlagener Saison herausgearbeitet.",
          ],
          technologies: ["SQL", "Python", "Power BI", "DAX"],
          link: "#",
          github: "https://github.com/Milos191405/Bundesliga-2023-2024",
        },
      ],
      otherProjects: [
        {
          name: "Job Market SQL Analysis",
          shortDescription:
            "SQL-Analyse von über 700.000 Data-Stellenanzeigen mit Joins, CTEs und Aggregationen zu bestbezahlten Rollen, gefragten Skills und optimalen Skill-Kombinationen für Data Analysts.",
          technologies: ["SQL", "Data Analysis"],
          link: "#",
          github:
            "https://github.com/Milos191405/SQL-Job-Analyse/blob/main/README.md",
        },
        {
          name: "House Sales Analysis",
          shortDescription:
            "Explorative Datenanalyse von Immobilienverkäufen in King County mit Python (Pandas, Matplotlib, Seaborn) zu Preisverteilungen, Lageeffekten und wichtigen Objektmerkmalen.",
          technologies: ["Python", "Pandas", "Matplotlib"],
          link: "#",
          github:
            "https://github.com/Milos191405/Python-House-properties/blob/main/README.md",
        },
      ],
    },
    contact: {
      heading: "Zusammenarbeit",
      subtitle:
        "Auf der Suche nach Festanstellungen als Data Analyst, Analytics Engineer oder Microsoft Fabric Data Engineer, sowie offen für ausgewählte BI-Projekte.",
      services: [
        {
          title: "Festanstellung (Vor Ort / Hybrid / Remote)",
          desc: "Verfügbar für Positionen als Data Analyst, Analytics Engineer und Fabric Data Engineer in Deutschland (Remote oder Rhein-Neckar Vor Ort / Hybrid).",
          icon: "briefcase",
        },
        {
          title: "Datenanalyse & BI-Beratung",
          desc: "Datenbereinigung, SQL- und Fabric-Modellierung, Star-Schemas und Power BI Dashboards für den operativen Alltag.",
          icon: "chart",
        },
      ],
      ctaButton: "E-Mail senden",
      ctaLinkedin: "Auf LinkedIn vernetzen",
      footer: "Entwickelt von Milos Mirkovic • 2026",
    },
  },
};
