/* All the words on the site live here. Edit this file to change the content. */

const profile = {
  name: "Nzeh Daniel Akujobi",
  shortName: "Nzeh Daniel",
  role: "Backend Engineer",
  field: "Health information systems",
  location: "Minna, Niger State, Nigeria",
  headline: "Backend engineer for health information systems.",
  intro:
    "I build and maintain electronic medical records, reporting pipelines and DHIS2 integrations for health programmes and digital health platforms in Nigeria. Most of my code is Java, C# and Rust on PostgreSQL.",
  resumeFile: "Nzeh-Daniel-Akujobi-CV-Backend-Engineer.pdf",
  email: "nzehdaniel@gmail.com",
  phone: "+234 806 563 1069",
  github: "https://github.com/NZEHAKUJOBI",
  linkedin: "https://www.linkedin.com/in/nzeh-daniel-6128a9128/",
  available: true
};

const facts = [
  {value: "7 yrs", label: "in health informatics"},
  {value: "30+", label: "facilities supported on RISE"},
  {value: "3", label: "main languages: Java, C#, Rust"}
];

// The path a patient record takes through the systems I work on.
const pipeline = [
  {
    step: "Capture",
    title: "Facility EMR",
    detail:
      "LAMIS 3 and LAMISPlus: registration, HTS, ART, pharmacy, biometrics"
  },
  {
    step: "Check",
    title: "Validation and sync",
    detail: "Duplicate clean-up, migration checks, facility to central sync"
  },
  {
    step: "Report",
    title: "National reporting",
    detail:
      "Quarterly PEPFAR reports, DATIM flat files, NDR XML, DHIS2 data sets"
  },
  {
    step: "Use",
    title: "Dashboards",
    detail: "Programme indicators in React, Power BI and Superset"
  }
];

const focus = [
  {
    title: "EMR development",
    body: "Features, fixes and releases for LAMIS 3 and LAMISPlus, the EMRs used across Nigeria's HIV programme: clinical forms, regimens, biometrics and data migration."
  },
  {
    title: "Programme reporting",
    body: "A quarterly PEPFAR reporting system that calculates the indicators and builds the DATIM flat file, plus RADET and NDR XML work inside the EMRs."
  },
  {
    title: "DHIS2 integration",
    body: "Services that map source data to DHIS2 data elements and org units, dry-run every push, send on a schedule and read the values back to confirm them."
  },
  {
    title: "Reporting dashboards",
    body: "APIs and front ends that put DHIS2 and EMR indicators in front of programme managers, with role-based access by state, facility and lab."
  }
];

const projects = [
  {
    name: "LAMIS 3",
    kind: "EMR development",
    context: "Jhpiego RISE project, 2022 to 2023",
    summary:
      "End-to-end development and maintenance of the Java EMR used at supported HIV treatment facilities in Taraba State.",
    points: [
      "End-to-end development across the EMR's modules: patient registration, HIV testing, clinic, pharmacy, laboratory, biometrics and reporting",
      "Took features from requirement to release: data model, business logic, screens and report output",
      "Improved existing modules and data quality ahead of migration to LAMISPlus",
      "Handled version upgrades, deployment and setup documentation"
    ],
    stack: ["Java", "JSP", "SQL", "NDR XSD"]
  },
  {
    name: "LAMISPlus",
    kind: "EMR module development",
    context: "Jhpiego RISE and HSCL, 2022 to 2026",
    summary:
      "End-to-end development, deployment and support for the Spring Boot and React EMR that replaced LAMIS 3.",
    points: [
      "End-to-end module development: backend services, database changes and front-end screens",
      "Worked across the patient, HIV, HTS, PMTCT, biometric and reporting modules",
      "Improved existing modules and took part in revamping the application",
      "National reporting to the NDR, and data concurrence between the EMR and national systems",
      "Data migration from LAMIS 3, deployment and support across 30+ facilities"
    ],
    stack: ["Java", "Spring Boot", "React", "PostgreSQL"]
  },
  {
    name: "Quarterly Report",
    kind: "PEPFAR quarterly reporting system",
    context: "HSCL, Dec 2025 to Apr 2026",
    summary:
      "A web system that turns EMR line lists into the quarterly PEPFAR indicator report and the DATIM flat file, so the figures are calculated the same way every quarter.",
    points: [
      "End-to-end development of the system: database, API and web front end",
      "Data import, indicator calculation and DATIM export modules, covering treatment, testing, prevention and viral suppression",
      "Sign-in, user roles and a review step before submission",
      "Packaged and deployed with Docker"
    ],
    stack: ["C#", "ASP.NET Core", "EF Core", "PostgreSQL", "React", "Docker"]
  },
  {
    name: "Mobihealth mobiDashboard",
    kind: "DHIS2 integration for mobile health",
    context: "Telehealth platform, 2026",
    summary:
      "A reporting workspace that sends telehealth and primary health centre data to DHIS2 safely, plus the management dashboard around it.",
    points: [
      "End-to-end development of the DHIS2 reporting workspace: backend services, database and admin screens",
      "Indicator definitions, DHIS2 mapping, and safe, scheduled sending of data with checks before and after each send",
      "Management dashboard modules for partner performance, referrals, issue reporting and offline data entry",
      "Deployment of the dashboard and the DHIS2 server with Docker"
    ],
    stack: ["C#", "ASP.NET Core 8", "EF Core", "PostgreSQL", "React", "Docker"]
  },
  {
    name: "Programme dashboards",
    kind: "Dashboards for DHIS2 and EMR reporting",
    context: "Jhpiego, HSCL and independent work, 2021 to 2026",
    summary:
      "Dashboards that turn routine programme data into something managers can act on.",
    points: [
      "End-to-end development of dashboards over DHIS2 and EMR data: data models, APIs and front ends",
      "Role-based access by state, facility and lab",
      "Power BI dashboards for programme review meetings"
    ],
    stack: ["Node.js", "React", "Power BI", "DHIS2", "SQL"]
  },
  {
    name: "Biometric attendance system",
    kind: "Fingerprint attendance and reporting",
    context: "Built for Jhpiego RISE, maintained since",
    summary:
      "A desktop attendance application with fingerprint capture, a reporting service and a web dashboard.",
    points: [
      "Spring Boot application with SecuGen fingerprint capture and matching",
      "ASP.NET Core report service with background jobs and database migrations",
      "React dashboard with state filters and charts"
    ],
    stack: ["Java", "Spring Boot", "C#", "ASP.NET Core", "React"]
  },
  {
    name: "DSA Tool",
    kind: "Data strategy assessment platform",
    context: "Data Factory Global, 2026",
    summary:
      "An assessment, scoring and recommendations tool rebuilt from scratch with a Rust API.",
    points: [
      "Rust workspace split into api, domain, db, scoring, reports, jobs and a command-line binary",
      "Axum and SQLx on PostgreSQL, with a React and TypeScript front end",
      "Container image built in CI and deployed with Dokploy"
    ],
    stack: ["Rust", "Axum", "SQLx", "PostgreSQL", "TypeScript"]
  }
];

const moreWork = [
  {
    name: "MegaWatt dashboard pipeline",
    detail:
      "Data platform with Airflow, Spark, Superset and MinIO behind Keycloak sign-in, with scheduled SQL transformations for data stewards."
  },
  {
    name: "TallyRoom",
    detail:
      "Election results collation: .NET services with SignalR live updates on PostgreSQL, plus Python scraping and OCR."
  },
  {
    name: "DataWeaver",
    detail:
      "Dataset marketplace built as C# services: API, file processing, crawler, payments and notifications."
  },
  {
    name: "MyStar Tracker API",
    detail: "ASP.NET Core backend for a school transport tracking product."
  }
];

const stack = [
  {
    group: "Languages",
    primary: ["Java", "C#", "Rust"],
    items: ["SQL", "TypeScript", "JavaScript", "Python"]
  },
  {
    group: "Backend",
    items: [
      "Spring Boot",
      "ASP.NET Core",
      "Entity Framework Core",
      "SignalR",
      "Axum",
      "SQLx",
      "Node.js",
      "REST APIs",
      "JWT auth"
    ]
  },
  {
    group: "Health systems",
    items: [
      "DHIS2",
      "LAMIS 3",
      "LAMISPlus",
      "NDR",
      "NOMIS",
      "RADET",
      "Biometrics"
    ]
  },
  {
    group: "Data",
    items: [
      "PostgreSQL",
      "MongoDB",
      "Airflow",
      "pandas",
      "Power BI",
      "Superset"
    ]
  },
  {
    group: "Delivery",
    items: ["Docker", "Dokploy", "nginx", "Git", "Keycloak", "MinIO"]
  }
];

const experience = [
  {
    role: "Platform Developer (Analytics and Software Management)",
    company: "Data Factory Global",
    date: "Nov 2026 to present",
    points: [
      "Build and maintain backend services, databases and APIs in Rust and C#",
      "Ship analytics features and dashboards, and manage releases and production deployments"
    ]
  },
  {
    role: "Health Informatics Officer",
    company: "Health Systems Consult Limited (HSCL), Kebbi State",
    date: "Sep 2025 to Oct 2026",
    points: [
      "Managed routine reporting on DHIS2 and LAMISPlus for supported facilities",
      "Validated data across LAMISPlus, DHIS2 and biometric systems and followed discrepancies to resolution",
      "Built the Quarterly Report system that calculates PEPFAR indicators and generates the DATIM flat file",
      "Built dashboards to track programme indicators"
    ]
  },
  {
    role: "Backend Developer (remote)",
    company: "MyStar Technologies",
    date: "May 2025 to Sep 2025",
    points: [
      "Developed secure data services, SQL queries and reporting workflows in ASP.NET Core"
    ]
  },
  {
    role: "Freelance Software and Data Systems Consultant",
    company: "Self-employed",
    date: "Jan 2024 to present",
    points: [
      "Design reporting databases, dashboards and API integrations for healthcare and operational platforms"
    ]
  },
  {
    role: "Health Informatics Assistant",
    company:
      "Jhpiego (Johns Hopkins University affiliate), RISE Project, PEPFAR/USAID",
    date: "Jan 2022 to Oct 2024",
    points: [
      "Developed and deployed LAMIS 3 and LAMISPlus updates and a biometric attendance application",
      "Led data migrations and EMR to NDR concurrence work across 30+ facilities",
      "Built Power BI dashboards; wrote SOPs and trained facility staff"
    ]
  },
  {
    role: "Strategic Information Optimizer",
    company: "Jhpiego, RISE Project",
    date: "Feb 2021 to Dec 2021",
    points: [
      "Prepared indicator dashboards and performance reports; ran data quality assessments"
    ]
  },
  {
    role: "Data Entry Specialist",
    company: "Jhpiego, Taraba State",
    date: "Oct 2019 to Dec 2020",
    points: [
      "Maintained and validated EMR records for routine HIV programme tracking"
    ]
  }
];

const education = [
  {
    title: "Higher National Diploma, Electrical and Electronic Engineering",
    place: "Air Force Institute of Technology, Kaduna",
    date: "2016 to 2018"
  },
  {
    title: "National Diploma, Electrical and Electronics Engineering",
    place:
      "Our Saviour Institute of Science, Agriculture and Technology, Enugu",
    date: "2013 to 2015"
  }
];

const certifications = [
  "Power BI, Data Lead Africa",
  "ArcGIS and GIS, Data Lead Africa",
  "R Programming and Manuscript Development, Data Lead Africa",
  "M&E Fundamentals, Global Health eLearning Center",
  "Data Quality, Global Health eLearning Center",
  "Site Improvement Through Monitoring and Evaluation, PEPFAR",
  "Gender-Based Violence, Jhpiego"
];

export {
  profile,
  facts,
  pipeline,
  focus,
  projects,
  moreWork,
  stack,
  experience,
  education,
  certifications
};
