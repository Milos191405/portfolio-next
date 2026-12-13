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
        "I build end-to-end data solutions — from Python-based data processing and SQL data modeling to Microsoft Fabric pipelines and interactive Power BI dashboards. I focus on data quality, reliable analytics, and actionable business insights.",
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
      quote: "“Data turns experience into insight.”",
      quoteSub: "End-to-End Analytics • Validation • BI Storytelling",
    },
    about: {
      heading: "About Me",
      paragraphs: [
        "I’m a Data Analyst and Analytics Engineer with a background in software development and hands-on experience in warehouse operations.",
        "I combine SQL, Python, Power BI, and Microsoft Fabric to build reliable data pipelines, structured analytical models, and business-focused dashboards.",
        "Previously, I worked for three years as a Frontend Developer, building web applications and integrating databases and APIs. Before that, I spent over 20 years in professional tennis as an athlete, head coach, club manager, and program director, developing a strong foundation in operations, event organization, performance analysis, and leadership.",
        "I’m particularly interested in applying data engineering and analytics to real-world business challenges, especially in logistics, supply chain, and industrial environments.",
      ],
      journeyTitle: "My Journey",
      journey: [
        {
          role: "Fabric Data Engineering (DP-700)",
          period: "2026 • Certified (DP-700)",
          desc: "Designing enterprise data engineering workflows in Microsoft Fabric, Lakehouse/Warehouse architecture, Spark, and automated data pipelines.",
          icon: "rocket",
        },
        {
          role: "Data Analyst & Analytics Engineer",
          period: "2024 – Present • Certified (DP-600 & PL-300)",
          desc: "Building Star Schemas, Python ETL pipelines, and interactive Power BI dashboards — combining hands-on warehouse & logistics domain insight with strict data quality.",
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
        "Technologies and methodologies I use to validate data, design relational models, and deliver actionable insights.",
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
        "End-to-end data pipelines, SQL modeling, Power BI dashboards, and interactive analytics.",
      otherHeading: "More Data & Analytics Projects",
      featuredProjects: [
        {
          id: "wct",
          name: "Warehouse Control Tower",
          shortDescription:
            "End-to-end data engineering and BI platform simulating a 3-hall German distribution center (110,000 orders, PostgreSQL Bronze/Silver/Gold Star Schema, and a 10-page Power BI Control Tower with ABC slotting, ROI simulator & live web showcase).",
          description: [
            "Simulated 3 years of 3-hall warehouse operations in Python (24,180 storage locations, 37,500 ABB-referenced SKUs, 110,000 orders, and 261,053 capacity-validated picking tasks).",
            "Engineered a PostgreSQL Medallion ETL pipeline (Bronze → Silver → Gold Star Schema with 4 dimensions & 8 fact tables), resolving 4,645 duplicates and 130K+ staging anomalies.",
            "Built a 10-page Power BI Control Tower (PBIP/TMDL, 115+ DAX measures) featuring What-If SLA & ROI simulators, single-order traceability, an 86-device 2D Fire Safety digital twin, and ABC Slotting Optimization.",
            "Proved Transportation (+22.7 h on late orders; 93.3% OTD) is the primary SLA bottleneck, surfaced 27.81% cross-hall picks (2,719 misplaced A-slots vs. 1,580 prime slots), and modeled ~816.6 h / €46.3K annual savings at 200K scale — live on Next.js.",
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
            "Reproducible Python ETL pipeline and 15-year EDA on 37.2M official Destatis road traffic accidents (COVID-19 recovery, road-type injury severity & calendar-normalized seasonality). 2026 time-series ML forecasting planned once full-year actuals are released.",
          description: [
            "Processed 15 complete years of official Destatis GENESIS data (table 46241-0002; 37.2M police-recorded accidents across Urban, Non-urban & Highway roads).",
            "Engineered a reproducible Python ETL pipeline (prepare_data.py) with automated cross-checks across accident categories and road locations (max diff = 0).",
            "Identified post-COVID stabilization (~2.51M/year in 2023–2025 vs. 2.69M peak in 2019) and proved non-urban roads carry the highest injury rate (14.5% vs. 11.2% urban).",
            "Calendar-day normalization revealed November (7,317/day) as peak daily risk and January (6,225/day) below February; staged 2026 actuals separately so upcoming time-series ML forecasting can be validated against a full 2026 holdout year.",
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
          name: "ATP Tennis Season 2024",
          shortDescription:
            "End-to-end data cleaning pipeline, PostgreSQL Star Schema, and multi-page Power BI dashboard.",
          description: [
            "Cleaned & validated 2,695+ ATP 2024 matches in Python (handling RET/W/O & missing durations)",
            "Designed a relational Star Schema in PostgreSQL with custom Head-to-Head views",
            "Engineered domain KPIs: Dominance Ratio, Clutch Index & surface win rates",
            "Built a 3-page interactive Power BI dashboard (Season Overview, Player & H2H)",
          ],
          technologies: ["Python", "PostgreSQL", "Power BI", "DAX"],
          link: "#",
          github: "https://github.com/Milos191405/Tennis-ATP",
        },
        {
          id: "bundesliga",
          name: "Bundesliga 2023/24 Performance Analysis",
          shortDescription:
            "End-to-end analysis of all 306 Bundesliga matches and 18 clubs combining SQL, Python (Z-scores & correlation matrices), and a 6-page Power BI report on team efficiency, home-vs-away consistency, and Bayer Leverkusen's unbeaten title run.",
          description: [
            "Analyzed all 306 matches and 18 clubs using SQL and Python (Pandas, Seaborn)",
            "Evaluated team efficiency via Z-scores and physical metrics correlation matrices",
            "Built a 6-page Power BI report covering offense, defense, and home-vs-away consistency",
            "Pinpointed the statistical drivers behind Bayer Leverkusen's unbeaten title run",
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
            "SQL analysis of 700k+ job postings to uncover salary and skill trends.",
          technologies: ["SQL", "Data Analysis"],
          link: "#",
          github:
            "https://github.com/Milos191405/SQL-Job-Analyse/blob/main/README.md",
        },
        {
          name: "House Sales Analysis",
          shortDescription:
            "EDA on King County housing data using Python, Pandas, and Seaborn.",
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
        "Open to full-time Data Analyst, Analytics Engineer, and Microsoft Fabric Data Engineer roles — as well as select BI & analytics consulting projects.",
      services: [
        {
          title: "Full-Time Roles (On-site / Hybrid / Remote)",
          desc: "Available for Data Analyst, Analytics Engineer, and Fabric Data Engineer positions across Germany (Remote or Rhein-Neckar On-site / Hybrid).",
          icon: "briefcase",
        },
        {
          title: "Data, BI & Analytics Consulting",
          desc: "End-to-end data cleaning, SQL/Fabric modeling, Star Schemas, and interactive Power BI dashboards tailored for clear business decisions.",
          icon: "chart",
        },
      ],
      ctaButton: "Send Email",
      ctaLinkedin: "Connect on LinkedIn",
      footer: "Designed & built by Milos Mirkovic — 2026",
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
        "Ich entwickle End-to-End-Datenlösungen — von der Datenverarbeitung in Python und SQL-Datenmodellierung bis hin zu Microsoft-Fabric-Pipelines und interaktiven Power BI Dashboards. Mein Fokus liegt auf hoher Datenqualität, verlässlicher Analytik und klaren Entscheidungsgrundlagen.",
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
      quote: "„Daten verwandeln Erfahrung in Erkenntnis.“",
      quoteSub: "End-to-End-Analytik • Datenvalidierung • BI Storytelling",
    },
    about: {
      heading: "Über mich",
      paragraphs: [
        "Ich bin Data Analyst und Analytics Engineer mit einem Hintergrund in der Softwareentwicklung sowie praktischer Erfahrung im operativen Lager- und Logistikbetrieb.",
        "Mit SQL, Python, Power BI und Microsoft Fabric entwickle ich zuverlässige Datenpipelines, strukturierte analytische Datenmodelle und geschäftsorientierte Dashboards.",
        "Zuvor arbeitete ich drei Jahre als Frontend-Entwickler an Webanwendungen sowie Datenbank- und API-Integrationen. Davor war ich über 20 Jahre im professionellen Tennissport als Athlet, Cheftrainer, Vereinsmanager und Programmdirektor tätig, was mein Verständnis für Organisation, Leistungsanalyse, Disziplin und Führung geprägt hat.",
        "Besonders begeistert mich der Einsatz von Data Engineering und Analytics für reale Herausforderungen in Logistik, Supply Chain und industriellen Umfeldern.",
      ],
      journeyTitle: "Mein Werdegang",
      journey: [
        {
          role: "Fabric Data Engineering (DP-700)",
          period: "2026 • Zertifiziert (DP-700)",
          desc: "Entwicklung von Enterprise-Data-Engineering-Lösungen mit Microsoft Fabric, Lakehouse/Warehouse-Architektur, Spark und automatisierten Datenpipelines.",
          icon: "rocket",
        },
        {
          role: "Data Analyst & Analytics Engineer",
          period: "2024 – Heute • Zertifiziert (DP-600 & PL-300)",
          desc: "Aufbau von Star-Schemas, Python-ETL-Pipelines und interaktiven Power BI Dashboards — verbunden mit praktischem Domänenwissen aus Lager und Logistik.",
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
        "Technologien und Methoden für Datenvalidierung, Datenmodellierung und Business Intelligence.",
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
        "End-to-End Datenpipelines, SQL-Modellierung, Power BI Dashboards und interaktive Analysen.",
      otherHeading: "Weitere Data- & Analytics-Projekte",
      featuredProjects: [
        {
          id: "wct",
          name: "Warehouse Control Tower",
          shortDescription:
            "End-to-End Data-Engineering- und BI-Plattform für ein deutsches 3-Hallen-Distributionszentrum (110.000 Aufträge, PostgreSQL Bronze/Silver/Gold Star-Schema und 10-seitiger Power BI Control Tower inkl. ABC-Slotting, ROI-Simulator & Web-Showcase).",
          description: [
            "Deterministische 3-Jahres-Lagersimulation in Python (24.180 Lagerplätze, 37.500 Artikel auf ABB-Basis, 110.000 Aufträge und 261.053 kapazitätsgeprüfte Kommissionierungen).",
            "Aufbau einer PostgreSQL-Medallion-Pipeline (Bronze → Silver → Gold Star-Schema mit 4 Dimensionen & 8 Faktentabellen) inkl. Bereinigung von 4.645 Duplikaten und 130.000+ Datenqualitätsfehlern.",
            "Entwicklung eines 10-seitigen Power BI Control Towers (PBIP/TMDL, 115+ DAX-Measures) mit What-If-SLA- & ROI-Simulatoren, Auftrags-Traceability, 2D-Brandschutz-Lageplan (86 Geräte) sowie ABC-Slotting-Optimierung.",
            "Engpassanalyse (93,3 % Liefertreue) identifiziert Transport (+22,7 Std.) als Haupttreiber, deckt 27,81 % hallenübergreifende Picks auf und modelliert ~816,6 Std. / ~46,3 T€ Einsparpotenzial p. a. (200K-Skala) — live als Next.js-Showcase.",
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
            "Reproduzierbare Python-ETL-Pipeline und 15-jährige EDA auf 37,2 Mio. offiziellen Destatis-Unfalldaten (COVID-19-Effekte, Verletzungsanteile nach Ortslage & kalendernormalisierte Saisonalität). Zeitreihen-ML-Prognose für 2026 geplant, sobald vollständige Jahresdaten vorliegen.",
          description: [
            "15 vollständige Jahre offizieller Destatis-GENESIS-Daten verarbeitet (Tabelle 46241-0002; 37,2 Mio. polizeilich erfasste Unfälle innerorts, außerorts & auf Autobahnen).",
            "Reproduzierbare Python-ETL-Pipeline (prepare_data.py) mit automatisierten Integritätsprüfungen über alle Unfallkategorien und Ortslagen (max diff = 0).",
            "Post-COVID-Stabilisierung (~2,51 Mio./Jahr in 2023–2025 nach 2,69 Mio.-Hoch 2019) sowie höchster Personenschaden-Anteil außerorts (14,5 % vs. 11,2 % innerorts) nachgewiesen.",
            "Kalendertag-Normalisierung zeigt November (7.317/Tag) als Spitzenmonat und Januar (6.225/Tag) unter Februar; 2026-Daten separat vorbereitet, um die kommende Zeitreihen-ML-Prognose gegen ein vollständiges 2026-Holdout-Jahr zu validieren.",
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
          name: "ATP Tennis Season 2024",
          shortDescription:
            "Datenbereinigung in Python, PostgreSQL Star-Schema und interaktives Power BI Dashboard.",
          description: [
            "Bereinigung & Validierung von 2.695+ ATP-Matches 2024 in Python (RET/W/O-Filterung)",
            "Aufbau eines relationalen Star-Schemas in PostgreSQL inkl. Head-to-Head-Views",
            "Entwicklung eigener KPIs: Dominance Ratio, Clutch Index & Belag-Siegquoten",
            "Interaktives 3-seitiges Power BI Dashboard (Saisonübersicht, Spieler & H2H)",
          ],
          technologies: ["Python", "PostgreSQL", "Power BI", "DAX"],
          link: "#",
          github: "https://github.com/Milos191405/Tennis-ATP",
        },
        {
          id: "bundesliga",
          name: "Bundesliga 2023/24 Performance-Analyse",
          shortDescription:
            "End-to-End-Analyse aller 306 Bundesliga-Spiele und 18 Vereine mit SQL, Python (Z-Scores & Korrelationsmatrizen) sowie einem 6-seitigen Power-BI-Bericht zu Team-Effizienz, Heim-/Auswärtskonstanz und Bayer Leverkusens ungeschlagener Meistersaison.",
          description: [
            "Analyse aller 306 Spiele und 18 Vereine mit SQL und Python (Pandas, Seaborn)",
            "Bewertung der Team-Effizienz mittels Z-Scores und Korrelationsmatrizen",
            "Erstellung eines 6-seitigen Power-BI-Berichts zu Offensive, Defensive und Heim-/Auswärtskonstanz",
            "Identifikation der statistischen Erfolgsfaktoren von Bayer Leverkusens ungeschlagener Saison",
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
            "SQL-Analyse von über 700.000 Stellenanzeigen zu Gehalts- und Skill-Trends.",
          technologies: ["SQL", "Data Analysis"],
          link: "#",
          github:
            "https://github.com/Milos191405/SQL-Job-Analyse/blob/main/README.md",
        },
        {
          name: "House Sales Analysis",
          shortDescription:
            "EDA des Immobilienmarkts in King County mit Python, Pandas und Seaborn.",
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
        "Offen für Festanstellungen als Data Analyst, Analytics Engineer und Microsoft Fabric Data Engineer sowie ausgewählte BI- & Analytics-Projekte.",
      services: [
        {
          title: "Festanstellung (Vor Ort / Hybrid / Remote)",
          desc: "Verfügbar für Positionen als Data Analyst, Analytics Engineer und Fabric Data Engineer in Deutschland (Remote oder Rhein-Neckar Vor Ort / Hybrid).",
          icon: "briefcase",
        },
        {
          title: "Datenanalyse & BI-Beratung",
          desc: "Datenbereinigung, SQL/Fabric-Modellierung, Star-Schemas und interaktive Power BI Dashboards für fundierte Unternehmensentscheidungen.",
          icon: "chart",
        },
      ],
      ctaButton: "E-Mail senden",
      ctaLinkedin: "Auf LinkedIn vernetzen",
      footer: "Entwickelt von Milos Mirkovic — 2026",
    },
  },
};
