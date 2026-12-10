import type {
  Cv,
  LanguageProficiency,
  SkillLevel,
} from "@/modules/cv/data/mappers";

interface SampleSpec {
  id: string;
  title: string;
  fullName: string;
  email: string;
  phone: string;
  location: string;
  website: string | null;
  linkedinUrl: string;
  avatarUrl: string | null;
  summary: string;
  experiences: Array<{
    company: string;
    title: string;
    location: string;
    start: string;
    end?: string;
    current?: boolean;
    bullets: string[];
  }>;
  education: Array<{
    institution: string;
    degree: string;
    field: string;
    start: string;
    end: string;
    gpa?: string;
  }>;
  skills: Array<{ category: string; items: string[] }>;
  projects: Array<{
    name: string;
    url?: string;
    start?: string;
    end?: string;
    bullets: string[];
  }>;
  certifications: Array<{ name: string; issuer: string; year: string }>;
  languages: Array<{ name: string; proficiency: LanguageProficiency }>;
}

const d = (iso: string) => new Date(`${iso}T00:00:00.000Z`);

function buildCv(spec: SampleSpec): Cv {
  let idx = 0;
  const nextId = () => `${spec.id}-${++idx}`;

  return {
    id: `sample-${spec.id}`,
    title: spec.title,
    slug: `sample-${spec.id}`,
    status: "published",
    templateId: spec.id,
    isDefault: false,
    createdAt: d("2026-01-10"),
    updatedAt: d("2026-12-10"),
    layout: null,
    customSections: [],
    personalInfo: {
      id: nextId(),
      fullName: spec.fullName,
      email: spec.email,
      phone: spec.phone,
      location: spec.location,
      website: spec.website,
      linkedinUrl: spec.linkedinUrl,
      summary: spec.summary,
      avatarUrl: spec.avatarUrl,
    },
    experiences: spec.experiences.map((exp, sortOrder) => ({
      id: nextId(),
      company: exp.company,
      title: exp.title,
      location: exp.location,
      startDate: d(exp.start),
      endDate: exp.end ? d(exp.end) : null,
      current: Boolean(exp.current),
      description: exp.bullets.join("\n"),
      sortOrder,
    })),
    education: spec.education.map((edu, sortOrder) => ({
      id: nextId(),
      institution: edu.institution,
      degree: edu.degree,
      field: edu.field,
      startDate: d(edu.start),
      endDate: d(edu.end),
      gpa: edu.gpa ?? null,
      description: null,
      sortOrder,
    })),
    skills: spec.skills.flatMap((group, gIdx) =>
      group.items.map((name, iIdx) => ({
        id: nextId(),
        name,
        level: (iIdx === 0 ? "expert" : "advanced") as SkillLevel,
        category: group.category,
        sortOrder: gIdx * 10 + iIdx,
      }))
    ),
    projects: spec.projects.map((proj, sortOrder) => ({
      id: nextId(),
      name: proj.name,
      url: proj.url ?? null,
      startDate: proj.start ? d(proj.start) : null,
      endDate: proj.end ? d(proj.end) : null,
      description: proj.bullets.join("\n"),
      sortOrder,
    })),
    certifications: spec.certifications.map((cert, sortOrder) => ({
      id: nextId(),
      name: cert.name,
      issuer: cert.issuer,
      issueDate: d(`${cert.year}-04-01`),
      expiryDate: null,
      credentialUrl: null,
      sortOrder,
    })),
    languages: spec.languages.map((lang, sortOrder) => ({
      id: nextId(),
      name: lang.name,
      proficiency: lang.proficiency,
      sortOrder,
    })),
  };
}

const SAMPLE_SPECS: Record<string, SampleSpec> = {
  lebenslauf: {
    id: "lebenslauf",
    title: "DIN Lebenslauf — Senior Software Engineer",
    fullName: "Lukas Weber",
    email: "lukas.weber@posteo.de",
    phone: "+49 170 482 9103",
    location: "Berlin, Germany",
    website: "https://github.com/lweber-de",
    linkedinUrl: "https://linkedin.com/in/lukasweber",
    avatarUrl: "/images/headshots/lukas.jpg",
    summary:
      "Senior Backend Engineer with 7+ years designing high-availability cloud services and B2B platforms in Germany. Experienced in Java, TypeScript, and PostgreSQL at enterprise scale with fluent German (C1) and English (C2).",
    experiences: [
      {
        company: "SAP SE",
        title: "Senior Backend Engineer — Cloud ERP Platform",
        location: "Berlin / Walldorf",
        start: "2022-03-01",
        current: true,
        bullets: [
          "Architected multi-tenant Spring Boot and NestJS microservices serving 1.4M daily enterprise users across DACH.",
          "Reduced p99 API latency by 38% via PostgreSQL composite indexing, read replicas, and Redis caching.",
          "Mentored 5 mid-level engineers and introduced automated OpenAPI contract testing across 4 squads.",
        ],
      },
      {
        company: "Zalando SE",
        title: "Software Engineer — Order Fulfillment",
        location: "Berlin, Germany",
        start: "2019-06-01",
        end: "2022-02-28",
        bullets: [
          "Built event-driven Kafka fulfillment pipelines processing 45,000 order state transitions per minute.",
          "Cut Kubernetes compute spend by €165k/year through JVM memory tuning and horizontal pod autoscaling.",
        ],
      },
    ],
    education: [
      {
        institution: "Technische Universität München (TUM)",
        degree: "M.Sc.",
        field: "Informatik (Computer Science)",
        start: "2017-10-01",
        end: "2019-05-01",
        gpa: "1.4",
      },
      {
        institution: "RWTH Aachen University",
        degree: "B.Sc.",
        field: "Software Systems Engineering",
        start: "2014-10-01",
        end: "2017-09-01",
        gpa: "1.6",
      },
    ],
    skills: [
      {
        category: "Backend & Cloud",
        items: [
          "Java 21",
          "Spring Boot",
          "TypeScript",
          "NestJS",
          "PostgreSQL",
          "Apache Kafka",
          "Kubernetes",
          "AWS",
        ],
      },
    ],
    projects: [
      {
        name: "Catena-X Data Space Connector",
        start: "2024-01-01",
        end: "2025-06-01",
        bullets: [
          "Co-authored sovereign B2B data-exchange connector compliant with German automotive supply-chain standards.",
        ],
      },
    ],
    certifications: [
      {
        name: "AWS Certified Solutions Architect – Professional",
        issuer: "Amazon Web Services",
        year: "2024",
      },
      {
        name: "Certified Kubernetes Application Developer (CKAD)",
        issuer: "CNCF",
        year: "2023",
      },
    ],
    languages: [
      { name: "German", proficiency: "fluent" },
      { name: "English", proficiency: "native" },
      { name: "French", proficiency: "intermediate" },
    ],
  },

  "berlin-tech": {
    id: "berlin-tech",
    title: "Berlin Tech — Staff Backend Engineer",
    fullName: "Elena Richter",
    email: "elena@richter.dev",
    phone: "+49 176 9201 4410",
    location: "Berlin, Germany",
    website: "https://github.com/erichter",
    linkedinUrl: "https://linkedin.com/in/erichter",
    avatarUrl: null,
    summary:
      "Staff Backend Engineer with 8+ years building high-throughput payment rails and distributed systems in Berlin. Focused on Go, TypeScript, sub-50ms p99 APIs, and pragmatic architecture.",
    experiences: [
      {
        company: "N26 Bank AG",
        title: "Staff Software Engineer — Core Payments",
        location: "Berlin, Germany",
        start: "2022-02-01",
        current: true,
        bullets: [
          "Led SEPA Instant settlement engine handling 1.2M daily transactions at 99.995% availability.",
          "Saved €240k/yr in AWS spend by migrating legacy JVM batch jobs to Go on Graviton Spot nodes.",
          "Authored engineering-wide idempotency and outbox RFC adopted across 9 product squads.",
        ],
      },
      {
        company: "Delivery Hero SE",
        title: "Senior Backend Engineer — Logistics Dispatch",
        location: "Berlin, Germany",
        start: "2019-04-01",
        end: "2022-01-31",
        bullets: [
          "Designed real-time courier matching service across 18 countries with <35ms p95 latency.",
          "Built consumer-driven contract testing pipeline reducing production rollback incidents by 52%.",
        ],
      },
      {
        company: "Flix SE",
        title: "Software Engineer — Dynamic Pricing",
        location: "Munich, Germany",
        start: "2017-07-01",
        end: "2019-03-31",
        bullets: [
          "Shipped seat-inventory pricing services in Node.js and PostgreSQL serving 40M+ annual passengers.",
        ],
      },
    ],
    education: [
      {
        institution: "Technische Universität Berlin",
        degree: "M.Sc.",
        field: "Computer Science",
        start: "2015-10-01",
        end: "2017-06-01",
        gpa: "1.3",
      },
    ],
    skills: [
      {
        category: "Languages",
        items: ["Go", "TypeScript", "SQL", "Python"],
      },
      {
        category: "Data & Infra",
        items: [
          "PostgreSQL",
          "Kafka",
          "Redis",
          "Kubernetes",
          "Terraform",
          "AWS",
        ],
      },
      {
        category: "Observability",
        items: ["OpenTelemetry", "Prometheus", "Grafana"],
      },
    ],
    projects: [
      {
        name: "pg-lock-inspector (1.9k GitHub stars)",
        url: "https://github.com/erichter/pg-lock-inspector",
        bullets: [
          "Open-source CLI analyzer detecting unsafe DDL table locks in CI before PostgreSQL migrations run in prod.",
        ],
      },
    ],
    certifications: [
      {
        name: "CKA — Certified Kubernetes Administrator",
        issuer: "CNCF",
        year: "2023",
      },
    ],
    languages: [
      { name: "English", proficiency: "native" },
      { name: "German", proficiency: "advanced" },
    ],
  },

  "frankfurt-executive": {
    id: "frankfurt-executive",
    title: "Frankfurt Executive — VP of Engineering",
    fullName: "Dr. Markus Hoffmann",
    email: "m.hoffmann@exec-dach.de",
    phone: "+49 160 884 2210",
    location: "Frankfurt am Main",
    website: null,
    linkedinUrl: "https://linkedin.com/in/markushoffmann",
    avatarUrl: "/images/headshots/markus.jpg",
    summary:
      "Technology executive with 14+ years scaling regulated FinTech and enterprise SaaS organizations across DACH. Proven track record leading 95+ engineers, passing BaFin/DORA audits, and scaling platforms through €120M ARR.",
    experiences: [
      {
        company: "Deutsche FinTech Cloud AG",
        title: "Vice President of Engineering",
        location: "Frankfurt am Main",
        start: "2021-01-01",
        current: true,
        bullets: [
          "Direct €18M annual R&D budget and 95 engineers across Core Ledger, Risk Analytics, Platform, and InfoSec.",
          "Led zero-downtime AWS Frankfurt (eu-central-1) migration passing full BaFin and DORA regulatory audits.",
          "Quadrupled release cadence while reducing voluntary engineering attrition from 16% to 5.4%.",
        ],
      },
      {
        company: "CommerzSystems GmbH",
        title: "Director of Platform Architecture",
        location: "Frankfurt am Main",
        start: "2017-05-01",
        end: "2020-12-31",
        bullets: [
          "Led 42 engineers delivering PSD2 Open Banking APIs serving 2.4M corporate & retail customers.",
          "Renegotiated multi-year cloud & enterprise licensing agreements, saving €1.9M over 36 months.",
        ],
      },
    ],
    education: [
      {
        institution: "Goethe University Frankfurt",
        degree: "Dr. rer. nat. (PhD)",
        field: "Distributed Systems",
        start: "2010-10-01",
        end: "2014-04-01",
        gpa: "Magna Cum Laude",
      },
      {
        institution: "Frankfurt School of Finance & Management",
        degree: "Executive MBA",
        field: "Corporate Finance & Strategy",
        start: "2018-09-01",
        end: "2020-06-01",
      },
    ],
    skills: [
      {
        category: "Executive Scope",
        items: [
          "Engineering Org Design",
          "BaFin & DORA Compliance",
          "Cloud FinOps",
          "M&A Tech Due Diligence",
          "Enterprise Architecture",
          "Board Reporting",
        ],
      },
    ],
    projects: [
      {
        name: "Series C & Pan-European Post-Merger Integration",
        bullets: [
          "Integrated 28-engineer Vienna acquisition into unified platform & SSO architecture within 90 days.",
        ],
      },
    ],
    certifications: [
      {
        name: "ISO/IEC 27001 Lead Implementer",
        issuer: "TÜV Süd",
        year: "2022",
      },
    ],
    languages: [
      { name: "German", proficiency: "native" },
      { name: "English", proficiency: "fluent" },
      { name: "French", proficiency: "intermediate" },
    ],
  },

  "munich-mittelstand": {
    id: "munich-mittelstand",
    title: "Munich Engineering — Senior Systems Engineer",
    fullName: "Jonas Becker",
    email: "jonas.becker@tum-alumni.de",
    phone: "+49 172 390 1128",
    location: "Munich, Germany",
    website: "https://github.com/jbecker-muc",
    linkedinUrl: "https://linkedin.com/in/jonasbecker",
    avatarUrl: "/images/headshots/jonas.jpg",
    summary:
      "Senior Systems & Cloud Telemetry Engineer with 7 years delivering safety-critical embedded C++/Rust and cloud fleet analytics for German automotive and rail leaders in Munich.",
    experiences: [
      {
        company: "BMW Group",
        title: "Senior Connected-Fleet Systems Engineer",
        location: "Munich, Germany",
        start: "2021-04-01",
        current: true,
        bullets: [
          "Architected over-the-air vehicle telemetry pipeline ingesting 2.1M connected vehicles in real time.",
          "Optimized C++20 edge gateway serialization on ARM64 Linux, cutting CPU utilization by 29%.",
          "Led ISO 26262 ASIL-B architecture reviews across 3 cross-functional Munich engineering teams.",
        ],
      },
      {
        company: "Siemens Mobility GmbH",
        title: "Embedded Software Engineer",
        location: "Munich, Germany",
        start: "2018-08-01",
        end: "2021-03-31",
        bullets: [
          "Developed real-time diagnostics firmware in Modern C++ for high-speed European rail control units.",
          "Automated Python hardware-in-the-loop (HIL) nightly regression suites, cutting release QA by 3 days.",
        ],
      },
    ],
    education: [
      {
        institution: "Technische Universität München (TUM)",
        degree: "M.Sc.",
        field: "Electrical & Computer Engineering",
        start: "2016-10-01",
        end: "2018-07-01",
        gpa: "1.3",
      },
      {
        institution: "KIT — Karlsruhe Institute of Technology",
        degree: "B.Sc.",
        field: "Computer Engineering",
        start: "2013-10-01",
        end: "2016-08-01",
      },
    ],
    skills: [
      {
        category: "Systems",
        items: ["C++20", "Rust", "Embedded Linux", "AUTOSAR", "CAN / Ethernet"],
      },
      {
        category: "Cloud & Edge",
        items: ["Python", "MQTT", "Kubernetes", "AWS IoT", "GitLab CI"],
      },
    ],
    projects: [
      {
        name: "FleetGuard Rust MQTT Edge Broker",
        bullets: [
          "Built low-footprint Rust telemetry forwarder deployed across 400+ prototype test vehicles with 60% lower RAM.",
        ],
      },
    ],
    certifications: [
      {
        name: "ISO 26262 Functional Safety Professional",
        issuer: "TÜV Rheinland",
        year: "2023",
      },
      {
        name: "Certified Kubernetes Administrator (CKA)",
        issuer: "CNCF",
        year: "2022",
      },
    ],
    languages: [
      { name: "German", proficiency: "native" },
      { name: "English", proficiency: "fluent" },
      { name: "Spanish", proficiency: "basic" },
    ],
  },

  "hamburg-minimal": {
    id: "hamburg-minimal",
    title: "Hamburg Minimal — Senior Product Manager",
    fullName: "Hannah Lindner",
    email: "hannah@lindner-pm.de",
    phone: "+49 173 614 8820",
    location: "Hamburg, Germany",
    website: null,
    linkedinUrl: "https://linkedin.com/in/hannahlindner",
    avatarUrl: null,
    summary:
      "Senior Product Manager with 6+ years leading B2B subscription, checkout, and growth squads in Hamburg. Pairs deep customer discovery with SQL and Amplitude experimentation to grow net revenue retention.",
    experiences: [
      {
        company: "New Work SE (XING)",
        title: "Senior Product Manager — Monetization & Billing",
        location: "Hamburg, Germany",
        start: "2022-01-01",
        current: true,
        bullets: [
          "Lifted annual pro-tier checkout conversion by +18.4% via localized SEPA, Klarna, and Apple Pay flows.",
          "Reduced involuntary subscription churn by 24% through smart retry orchestration and lifecycle testing.",
          "Lead cross-functional squad of 7 engineers, 2 product designers, and 1 analytics engineer.",
        ],
      },
      {
        company: "ABOUT YOU SE & Co. KG",
        title: "Product Manager — Retention & Onboarding",
        location: "Hamburg, Germany",
        start: "2019-05-01",
        end: "2021-12-31",
        bullets: [
          "Shipped personalized sizing & onboarding journey lifting Day-30 buyer retention by +11pp across 14 EU markets.",
          "Ran 45+ statistically rigorous A/B experiments per year with engineering and data science.",
        ],
      },
    ],
    education: [
      {
        institution: "University of Hamburg",
        degree: "M.Sc.",
        field: "Information Systems (Wirtschaftsinformatik)",
        start: "2017-04-01",
        end: "2019-03-31",
        gpa: "1.5",
      },
    ],
    skills: [
      {
        category: "Product & Analytics",
        items: [
          "Product Strategy",
          "Pricing & Packaging",
          "A/B Experimentation",
          "SQL (BigQuery)",
          "Amplitude",
          "Figma",
          "GDPR Privacy-by-Design",
        ],
      },
    ],
    projects: [
      {
        name: "DACH B2B Self-Serve Team Seat Expansion",
        bullets: [
          "Designed frictionless admin seat-upgrade flow generating €1.7M incremental ARR in first 2 quarters.",
        ],
      },
    ],
    certifications: [
      {
        name: "Reforge — Growth Series & Monetization",
        issuer: "Reforge",
        year: "2023",
      },
    ],
    languages: [
      { name: "German", proficiency: "native" },
      { name: "English", proficiency: "fluent" },
    ],
  },

  "blue-card-compact": {
    id: "blue-card-compact",
    title: "Blue Card One-Pager — Cloud & DevOps Engineer",
    fullName: "Arjun Patel",
    email: "arjun.patel@cloudops.io",
    phone: "+49 152 0912 3340",
    location: "Munich, Germany (EU Blue Card)",
    website: "https://github.com/arjun-infra",
    linkedinUrl: "https://linkedin.com/in/arjunpatel-cloud",
    avatarUrl: null,
    summary:
      "Senior Cloud & Platform Engineer with 7 years automating multi-region AWS/Kubernetes infrastructure and GDPR-compliant EU data residency. ANABIN H+ verified B.Tech degree; based in Munich.",
    experiences: [
      {
        company: "Celonis SE",
        title: "Senior Cloud Platform Engineer",
        location: "Munich, Germany",
        start: "2022-05-01",
        current: true,
        bullets: [
          "Operate 14 multi-region AWS EKS production clusters supporting 900+ microservices at 99.99% SLA.",
          "Created golden Terraform & ArgoCD modules cutting tenant provisioning from 3 days to 18 minutes.",
          "Automated ISO 27001 & SOC 2 policy-as-code guardrails using OPA Gatekeeper and Trivy.",
        ],
      },
      {
        company: "Razorpay",
        title: "DevOps & Site Reliability Engineer",
        location: "Bengaluru, India",
        start: "2019-06-01",
        end: "2022-04-30",
        bullets: [
          "Built GitHub Actions & Argo Rollouts canary pipelines for 40+ high-volume payment microservices.",
          "Reduced monthly AWS compute and RDS costs by 31% via rightsizing and Reserved Instance automation.",
        ],
      },
    ],
    education: [
      {
        institution: "NIT Surathkal (ANABIN H+ Verified)",
        degree: "B.Tech",
        field: "Computer Science & Engineering",
        start: "2013-08-01",
        end: "2017-05-01",
        gpa: "8.9/10",
      },
    ],
    skills: [
      {
        category: "Platform",
        items: [
          "AWS",
          "Kubernetes",
          "Terraform",
          "ArgoCD",
          "Docker",
          "Go",
          "Linux",
          "Prometheus",
        ],
      },
    ],
    projects: [
      {
        name: "Zero-Downtime EU Data Residency Migration",
        bullets: [
          "Migrated 18TB PostgreSQL & S3 workloads to AWS eu-central-1 (Frankfurt) with zero SLA breach.",
        ],
      },
    ],
    certifications: [
      {
        name: "AWS Solutions Architect – Professional",
        issuer: "AWS",
        year: "2024",
      },
      { name: "CKA & CKS Kubernetes Security", issuer: "CNCF", year: "2023" },
    ],
    languages: [
      { name: "English", proficiency: "fluent" },
      { name: "German", proficiency: "intermediate" },
    ],
  },

  "heidelberg-academic": {
    id: "heidelberg-academic",
    title: "Heidelberg Academic — AI Research Scientist",
    fullName: "Dr. Sofia Alvarez",
    email: "sofia.alvarez@uni-heidelberg.de",
    phone: "+49 174 228 9015",
    location: "Heidelberg, Germany",
    website: "https://scholar.google.com",
    linkedinUrl: "https://linkedin.com/in/sofiaalvarez-ai",
    avatarUrl: null,
    summary:
      "Applied AI Research Scientist specializing in verifiable multilingual LLMs, retrieval-augmented reasoning, and hallucination guardrails. 1,420+ citations across ACL, NeurIPS, and EMNLP.",
    experiences: [
      {
        company: "Bosch Center for Artificial Intelligence (BCAI)",
        title: "Senior Research Scientist — Reliable Foundation Models",
        location: "Renningen / Stuttgart",
        start: "2023-06-01",
        current: true,
        bullets: [
          "Lead 4-researcher team building citation-grounded RAG agents deployed to 18,000 Bosch engineers.",
          "Filed 2 European patents on deterministic tool-use verification and uncertainty calibration.",
        ],
      },
      {
        company: "Heidelberg University — Computational Linguistics",
        title: "Doctoral Researcher & Lecturer",
        location: "Heidelberg, Germany",
        start: "2019-10-01",
        end: "2023-05-31",
        bullets: [
          "Published 7 first-author peer-reviewed papers and supervised 9 M.Sc. thesis projects.",
        ],
      },
    ],
    education: [
      {
        institution: "Ruprecht-Karls-Universität Heidelberg",
        degree: "Dr. phil. (PhD)",
        field: "Computational Linguistics",
        start: "2019-10-01",
        end: "2023-05-01",
        gpa: "Summa Cum Laude",
      },
      {
        institution: "ETH Zürich",
        degree: "M.Sc.",
        field: "Data Science",
        start: "2017-09-01",
        end: "2019-07-01",
      },
    ],
    skills: [
      {
        category: "Research Stack",
        items: [
          "PyTorch",
          "JAX",
          "vLLM",
          "HuggingFace",
          "CUDA",
          "Python",
          "LaTeX",
          "Evaluation Harnesses",
        ],
      },
    ],
    projects: [
      {
        name: "Alvarez et al. (ACL 2025, Oral) — Faithfulness Verification in German Statutory QA",
        bullets: [
          "Introduced benchmark & symbolic constraint decoder reducing legal citation hallucinations by 74%.",
        ],
      },
      {
        name: "Alvarez & Müller (NeurIPS 2024) — Cross-Lingual Sparse Distillation",
        bullets: [
          "Achieved 3.1x inference speedup on 8B multilingual checkpoints with <0.6% F1 degradation.",
        ],
      },
    ],
    certifications: [
      {
        name: "DAAD Doctoral Research Fellowship",
        issuer: "DAAD Germany",
        year: "2021",
      },
    ],
    languages: [
      { name: "Spanish", proficiency: "native" },
      { name: "English", proficiency: "fluent" },
      { name: "German", proficiency: "advanced" },
    ],
  },

  "cologne-studio": {
    id: "cologne-studio",
    title: "Cologne Studio — Staff Product Designer",
    fullName: "Mia Schneider",
    email: "mia@schneider.design",
    phone: "+49 175 662 0911",
    location: "Cologne, Germany",
    website: "https://schneider.design",
    linkedinUrl: "https://linkedin.com/in/miaschneider",
    avatarUrl: "/images/headshots/mia.jpg",
    summary:
      "Staff Product Designer & Design Systems Lead with 8 years crafting accessible B2B workflows and multi-brand token architectures at leading German unicorns.",
    experiences: [
      {
        company: "Personio SE & Co. KG",
        title: "Staff Product Designer — Design Systems & Core HR",
        location: "Munich / Cologne Remote",
        start: "2022-03-01",
        current: true,
        bullets: [
          "Architected multi-theme Figma & CSS token system adopted across 32 designers and 18 frontend squads.",
          "Redesigned German DATEV payroll onboarding wizard, cutting customer setup time by 41%.",
        ],
      },
      {
        company: "DeepL SE",
        title: "Senior Product Designer — Editor & Terminology",
        location: "Cologne, Germany",
        start: "2019-02-01",
        end: "2022-02-28",
        bullets: [
          "Designed DeepL Write split-pane editing interface and enterprise glossary collaboration tools.",
          "Led 60+ bilingual usability studies and shipped WCAG 2.1 AA keyboard navigation overhaul.",
        ],
      },
    ],
    education: [
      {
        institution: "KISD — Köln International School of Design",
        degree: "B.A.",
        field: "Integrated & Interaction Design",
        start: "2015-10-01",
        end: "2019-01-31",
        gpa: "1.2",
      },
    ],
    skills: [
      {
        category: "Design & Code",
        items: [
          "Figma",
          "Design Tokens",
          "Prototyping",
          "React / Tailwind",
          "WCAG 2.2 AA",
          "User Research",
        ],
      },
    ],
    projects: [
      {
        name: "Personio Semantic Token Pipeline",
        url: "https://schneider.design/tokens",
        bullets: [
          "Automated Style Dictionary sync from Figma Variables to CSS custom properties, cutting UI QA bugs by 58%.",
        ],
      },
      {
        name: "DeepL Enterprise Glossary",
        bullets: [
          "Self-serve terminology manager adopted by 18,000+ European B2B teams within 90 days of launch.",
        ],
      },
    ],
    certifications: [
      {
        name: "IAAP Certified Professional in Web Accessibility (CPWA)",
        issuer: "IAAP",
        year: "2023",
      },
    ],
    languages: [
      { name: "German", proficiency: "native" },
      { name: "English", proficiency: "fluent" },
    ],
  },

  "stuttgart-precision": {
    id: "stuttgart-precision",
    title: "Stuttgart Precision — DevOps & Platform Lead",
    fullName: "Felix Bauer",
    email: "felix.bauer@infra-stuttgart.de",
    phone: "+49 171 552 0419",
    location: "Stuttgart, Germany",
    website: "https://github.com/fbauer-ops",
    linkedinUrl: "https://linkedin.com/in/felixbauer",
    avatarUrl: "/images/headshots/felix.jpg",
    summary:
      "Platform Engineering & SRE Lead with 8+ years building TISAX- and ISO-27001-compliant Kubernetes platforms and developer portals for German automotive & industrial leaders.",
    experiences: [
      {
        company: "Porsche Digital GmbH",
        title: "Lead Platform Engineer — Internal Developer Platform",
        location: "Stuttgart / Ludwigsburg",
        start: "2021-01-01",
        current: true,
        bullets: [
          "Lead 6-engineer platform team operating Backstage & Kubernetes clusters for 45 digital product squads.",
          "Cut mean time to recovery (MTTR) by 64% using OpenTelemetry distributed tracing and automated rollbacks.",
        ],
      },
      {
        company: "Robert Bosch GmbH",
        title: "Senior Cloud Infrastructure Engineer",
        location: "Stuttgart, Germany",
        start: "2018-04-01",
        end: "2020-12-31",
        bullets: [
          "Automated AWS and Azure landing zones with Terraform across 120+ connected manufacturing services.",
          "Enforced zero-trust mTLS service mesh (Istio) passing TISAX automotive security assessment.",
        ],
      },
    ],
    education: [
      {
        institution: "Universität Stuttgart",
        degree: "M.Sc.",
        field: "Informatik",
        start: "2013-10-01",
        end: "2018-03-31",
        gpa: "1.5",
      },
    ],
    skills: [
      {
        category: "Platform & Security",
        items: [
          "Kubernetes",
          "Terraform",
          "AWS",
          "Azure",
          "Go",
          "Istio",
          "Backstage",
          "OpenTelemetry",
        ],
      },
    ],
    projects: [
      {
        name: "TISAX-Compliant Golden Path Templates",
        bullets: [
          "Standardized CI/CD + SBOM signing templates reducing new service security sign-off from 4 weeks to 2 days.",
        ],
      },
    ],
    certifications: [
      {
        name: "CKS — Certified Kubernetes Security Specialist",
        issuer: "CNCF",
        year: "2024",
      },
      {
        name: "AWS Certified DevOps Engineer – Professional",
        issuer: "AWS",
        year: "2023",
      },
    ],
    languages: [
      { name: "German", proficiency: "native" },
      { name: "English", proficiency: "fluent" },
    ],
  },

  "zurich-classic": {
    id: "zurich-classic",
    title: "DACH Classic — Corporate Finance & M&A",
    fullName: "Klara Novak",
    email: "klara.novak@dach-advisory.eu",
    phone: "+49 170 912 4401",
    location: "Munich / Zurich",
    website: null,
    linkedinUrl: "https://linkedin.com/in/klaranovak",
    avatarUrl: "/images/headshots/klara.jpg",
    summary:
      "CFA-chartered M&A and Corporate Finance Manager with 7+ years executing cross-border DACH software and infrastructure transactions totaling €840M+ enterprise value.",
    experiences: [
      {
        company: "Allianz Capital Partners",
        title: "Senior M&A & Investments Manager",
        location: "Munich, Germany",
        start: "2021-03-01",
        current: true,
        bullets: [
          "Led valuation, commercial due diligence, and SPA structuring across 6 DACH mid-market acquisitions (€840M EV).",
          "Partner with portfolio CFOs on 100-day post-merger value creation, KPI dashboards, and debt refinancing.",
        ],
      },
      {
        company: "UBS AG",
        title: "Investment Banking Associate — DACH TMT",
        location: "Zurich, Switzerland",
        start: "2018-07-01",
        end: "2021-02-28",
        bullets: [
          "Advised DAX and SMI corporate clients on cross-border carve-outs, sell-side mandates, and LBO models.",
          "Coordinated multi-jurisdictional tax, legal, and financial due diligence workstreams.",
        ],
      },
    ],
    education: [
      {
        institution: "University of St. Gallen (HSG)",
        degree: "M.A.",
        field: "Banking & Finance",
        start: "2016-09-01",
        end: "2018-06-01",
        gpa: "5.6 / 6.0",
      },
      {
        institution: "Ludwig-Maximilians-Universität München (LMU)",
        degree: "B.Sc.",
        field: "Business Administration",
        start: "2013-10-01",
        end: "2016-07-01",
      },
    ],
    skills: [
      {
        category: "Finance & Advisory",
        items: [
          "M&A Execution",
          "LBO & DCF Modeling",
          "IFRS & HGB",
          "Post-Merger Integration",
          "SAP S/4HANA",
          "Bloomberg",
        ],
      },
    ],
    projects: [
      {
        name: "€210M B2B SaaS Carve-Out (Germany / Switzerland)",
        bullets: [
          "Structured transitional service agreements (TSAs) and standalone SaaS ARR reporting within 14 weeks.",
        ],
      },
    ],
    certifications: [
      {
        name: "Chartered Financial Analyst (CFA)",
        issuer: "CFA Institute",
        year: "2022",
      },
    ],
    languages: [
      { name: "German", proficiency: "native" },
      { name: "English", proficiency: "fluent" },
      { name: "French", proficiency: "advanced" },
    ],
  },

  "amsterdam-product": {
    id: "amsterdam-product",
    title: "EU Product & Growth — Lead Product Manager",
    fullName: "Nadia Hassan",
    email: "nadia.hassan@euproduct.io",
    phone: "+49 157 8821 9044",
    location: "Berlin, Germany",
    website: null,
    linkedinUrl: "https://linkedin.com/in/nadiahassan",
    avatarUrl: "/images/headshots/nadia.jpg",
    summary:
      "Lead Product Manager specializing in European FinTech onboarding, product-led growth (PLG), and localized DACH payment conversion (+€4.2M incremental ARR).",
    experiences: [
      {
        company: "Mollie B.V.",
        title: "Lead Product Manager — DACH Merchant Growth",
        location: "Berlin / Amsterdam",
        start: "2022-02-01",
        current: true,
        bullets: [
          "Owned end-to-end KYB verification and SEPA/Giropay activation for German & Austrian merchants.",
          "Increased German SMB onboarding completion from 48% to 67% within two quarters (+€4.2M ARR).",
          "Lead 2 product squads (14 engineers, 2 designers, 2 data analysts).",
        ],
      },
      {
        company: "Trade Republic Bank GmbH",
        title: "Senior Product Manager — Activation & Savings Plans",
        location: "Berlin, Germany",
        start: "2019-06-01",
        end: "2022-01-31",
        bullets: [
          "Launched automated recurring ETF savings plans across 6 European countries.",
          "Lifted 90-day funded-account retention by +19% YoY through instant VideoIdent improvements.",
        ],
      },
    ],
    education: [
      {
        institution: "Technische Universität München (TUM)",
        degree: "M.Sc.",
        field: "Management & Technology",
        start: "2017-10-01",
        end: "2019-05-01",
        gpa: "1.4",
      },
    ],
    skills: [
      {
        category: "PLG & FinTech",
        items: [
          "PLG Funnels",
          "KYB / KYC Flows",
          "SEPA & Payments",
          "SQL / dbt",
          "Mixpanel",
          "Linear",
          "Figma",
        ],
      },
    ],
    projects: [
      {
        name: "Automated German GmbH Commercial Register Lookup",
        bullets: [
          "Integrated live Handelsregister pre-fill, cutting KYB document rejections by 53%.",
        ],
      },
    ],
    certifications: [
      {
        name: "Certified Scrum Product Owner (CSPO)",
        issuer: "Scrum Alliance",
        year: "2021",
      },
    ],
    languages: [
      { name: "English", proficiency: "fluent" },
      { name: "German", proficiency: "advanced" },
      { name: "Arabic", proficiency: "native" },
    ],
  },

  "vienna-editorial": {
    id: "vienna-editorial",
    title: "Vienna Editorial — Head of Brand & Content",
    fullName: "Clara Brandt",
    email: "clara@brandt-editorial.eu",
    phone: "+49 162 409 7712",
    location: "Berlin / Vienna",
    website: "https://clarabrandt.eu",
    linkedinUrl: "https://linkedin.com/in/clarabrandt",
    avatarUrl: null,
    summary:
      "Head of Brand & Editorial Strategy with 9 years building high-trust B2B SaaS publications, category narratives, and organic acquisition engines across DACH (420k monthly readers).",
    experiences: [
      {
        company: "Pitch Software GmbH",
        title: "Head of Brand & Editorial",
        location: "Berlin, Germany",
        start: "2022-01-01",
        current: true,
        bullets: [
          "Directed global brand messaging, customer case-study studio, and European GTM launch campaigns.",
          "Scaled editorial publication and weekly newsletter to 85,000 subscribers at a 44% average open rate.",
        ],
      },
      {
        company: "Bitpanda GmbH",
        title: "Senior Brand & Communications Lead — DACH",
        location: "Vienna, Austria",
        start: "2018-09-01",
        end: "2021-12-31",
        bullets: [
          "Led brand localization and educational content academy across Germany, Austria, and Switzerland.",
          "Managed 6 writers, 2 brand designers, and €1.2M annual production budget.",
        ],
      },
    ],
    education: [
      {
        institution: "Universität Wien",
        degree: "M.A.",
        field: "Communication Science & Journalism",
        start: "2015-10-01",
        end: "2017-07-01",
        gpa: "With Distinction",
      },
    ],
    skills: [
      {
        category: "Editorial & Brand",
        items: [
          "Brand Positioning",
          "Editorial SEO",
          "Executive Ghostwriting",
          "DACH PR",
          "Newsletter Growth",
          "Creative Direction",
        ],
      },
    ],
    projects: [
      {
        name: "Red Dot Award — B2B Brand Architecture Rebrand",
        bullets: [
          "Led cross-functional rebrand lifting direct organic demo requests by +34% YoY.",
        ],
      },
    ],
    certifications: [
      {
        name: "Red Dot Winner — Brand & Communication Design",
        issuer: "Red Dot",
        year: "2023",
      },
    ],
    languages: [
      { name: "German", proficiency: "native" },
      { name: "English", proficiency: "fluent" },
      { name: "Italian", proficiency: "intermediate" },
    ],
  },
};

const SAMPLE_CACHE = new Map<string, Cv>();

export function getSampleCvForTemplate(templateId: string): Cv {
  const key = templateId in SAMPLE_SPECS ? templateId : "lebenslauf";
  const cached = SAMPLE_CACHE.get(key);
  if (cached) return cached;
  const built = buildCv(SAMPLE_SPECS[key]);
  SAMPLE_CACHE.set(key, built);
  return built;
}
