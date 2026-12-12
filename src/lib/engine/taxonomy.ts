import { LevelLabel, ProficiencyLevel } from "@/lib/types";

export interface SkillDefinition {
  canonical: string;
  category:
    | "Data & ML"
    | "Engineering"
    | "Frontend & Design"
    | "Retail & Operations"
    | "Product & Delivery"
    | "Marketing & Analytics"
    | "Finance";
  aliases: string[];
  titleKeywords: string[];
}

export interface AdjacencyEdge {
  from: string;
  to: string;
  weight: number; // 0..1
  weeksToLearn: number;
  learningPath: string;
}

export const SKILL_TAXONOMY: SkillDefinition[] = [
  {
    canonical: "React",
    category: "Frontend & Design",
    aliases: ["react", "reactjs", "react.js", "react js", "next.js", "nextjs"],
    titleKeywords: ["frontend", "front-end", "ui engineer", "react"],
  },
  {
    canonical: "TypeScript",
    category: "Frontend & Design",
    aliases: ["typescript", "ts"],
    titleKeywords: ["frontend", "fullstack", "typescript"],
  },
  {
    canonical: "Tailwind",
    category: "Frontend & Design",
    aliases: ["tailwind", "tailwindcss", "tailwind css"],
    titleKeywords: ["frontend", "ui"],
  },
  {
    canonical: "Figma",
    category: "Frontend & Design",
    aliases: ["figma", "ui design", "ux design", "google ux design certificate", "wireframing"],
    titleKeywords: ["designer", "ux", "ui"],
  },
  {
    canonical: "User research",
    category: "Frontend & Design",
    aliases: ["user research", "usability testing", "ux research", "google ux design certificate", "help-centre", "redesigned"],
    titleKeywords: ["ux", "researcher", "designer"],
  },
  {
    canonical: "Data visualisation",
    category: "Marketing & Analytics",
    aliases: [
      "data visualisation",
      "data visualization",
      "power bi",
      "looker studio",
      "tableau",
      "dashboards",
      "dashboard",
      "recharts",
      "charts",
    ],
    titleKeywords: ["bi", "visualisation", "visualization", "analytics", "frontend"],
  },
  {
    canonical: "Python",
    category: "Data & ML",
    aliases: ["python", "pandas", "numpy", "scikit-learn", "sklearn", "py"],
    titleKeywords: ["python", "data scientist", "ml", "machine learning", "data engineer"],
  },
  {
    canonical: "Time-series forecasting",
    category: "Data & ML",
    aliases: [
      "time-series forecasting",
      "time series forecasting",
      "time-series",
      "time series",
      "forecasting",
      "arima",
      "prophet",
      "cash-flow forecast",
      "demand forecast",
      "demand forecasting",
    ],
    titleKeywords: ["forecasting", "data scientist", "quant"],
  },
  {
    canonical: "Machine learning",
    category: "Data & ML",
    aliases: ["machine learning", "scikit-learn", "clustering model", "predictive model", "ml"],
    titleKeywords: ["ml", "machine learning", "ai", "data scientist"],
  },
  {
    canonical: "SQL",
    category: "Data & ML",
    aliases: ["sql", "postgresql", "postgres", "mysql", "sqlite", "bigquery", "data warehouse"],
    titleKeywords: ["data", "sql", "database", "analytics", "backend"],
  },
  {
    canonical: "ETL",
    category: "Engineering",
    aliases: ["etl", "elt", "data pipeline", "ingestion", "kafka", "pos database", "warehouse"],
    titleKeywords: ["data engineer", "etl", "pipeline"],
  },
  {
    canonical: "Airflow",
    category: "Engineering",
    aliases: ["airflow", "apache airflow", "dag", "scheduled jobs"],
    titleKeywords: ["data engineer", "airflow"],
  },
  {
    canonical: "Java",
    category: "Engineering",
    aliases: ["java", "spring boot", "spring"],
    titleKeywords: ["java", "backend"],
  },
  {
    canonical: "Inventory planning",
    category: "Retail & Operations",
    aliases: [
      "inventory planning",
      "inventory management",
      "stock planning",
      "replenishment",
      "replenishment rules",
      "safety stock",
    ],
    titleKeywords: ["inventory", "supply chain", "merchandiser", "operations"],
  },
  {
    canonical: "Retail operations",
    category: "Retail & Operations",
    aliases: [
      "retail operations",
      "store operations",
      "stores",
      "store replenishment",
      "pos",
      "shelf-level",
      "vendor negotiation",
      "festive-season",
    ],
    titleKeywords: ["retail", "store operations", "merchandising"],
  },
  {
    canonical: "A/B testing",
    category: "Marketing & Analytics",
    aliases: ["a/b testing", "a/b tests", "ab testing", "experimentation", "split testing"],
    titleKeywords: ["growth", "experimentation", "campaign analyst"],
  },
  {
    canonical: "Campaign management",
    category: "Marketing & Analytics",
    aliases: ["campaign management", "email campaign", "copywriting", "marketing"],
    titleKeywords: ["marketing", "campaign"],
  },
  {
    canonical: "Agile delivery",
    category: "Product & Delivery",
    aliases: ["agile delivery", "scrum", "certified scrum master", "jira", "project tracking", "sprint"],
    titleKeywords: ["scrum", "project manager", "coordinator", "delivery", "agile"],
  },
  {
    canonical: "Stakeholder management",
    category: "Product & Delivery",
    aliases: [
      "stakeholder management",
      "cross-functional",
      "hackathon",
      "onboarding",
      "team management",
      "communication",
    ],
    titleKeywords: ["manager", "coordinator", "lead", "scrum"],
  },
  {
    canonical: "Financial modelling",
    category: "Finance",
    aliases: ["financial modelling", "financial modeling", "budgeting", "reconciliation", "excel", "ca inter"],
    titleKeywords: ["finance", "accountant", "fp&a"],
  },
  {
    canonical: "Supplier management",
    category: "Retail & Operations",
    aliases: [
      "supplier management",
      "supplier scorecard",
      "supplier scorecards",
      "supplier lead times",
      "vendor performance",
      "supplier relations",
      "procurement",
    ],
    titleKeywords: ["procurement", "buyer", "sourcing", "vendor manager"],
  },
  {
    canonical: "API development",
    category: "Engineering",
    aliases: [
      "api development",
      "rest api",
      "rest apis",
      "rest endpoint",
      "rest endpoints",
      "node.js",
      "nodejs",
      "api contracts",
    ],
    titleKeywords: ["api developer", "backend engineer", "integration engineer"],
  },
  {
    canonical: "Point-of-sale systems",
    category: "Retail & Operations",
    aliases: [
      "point-of-sale systems",
      "point of sale systems",
      "point-of-sale system",
      "point of sale terminal",
    ],
    titleKeywords: ["pos analyst", "retail systems"],
  },
  {
    canonical: "Demand planning",
    category: "Retail & Operations",
    aliases: [
      "demand planning",
      "seasonal demand",
      "demand planner",
      "demand plan",
      "demand plans",
    ],
    titleKeywords: ["demand planner", "forecasting", "supply planner"],
  },
  {
    canonical: "Marketing automation",
    category: "Marketing & Analytics",
    aliases: [
      "marketing automation",
      "automated loyalty email",
      "automated email journeys",
      "salesforce marketing cloud",
      "braze",
      "lifecycle automation",
    ],
    titleKeywords: ["marketing automation", "crm", "campaign"],
  },
  {
    canonical: "Customer segmentation",
    category: "Marketing & Analytics",
    aliases: [
      "customer segmentation",
      "segmented customers",
      "segmented members",
      "segmenting customers",
      "customer cohorts",
    ],
    titleKeywords: ["segmentation", "crm", "customer insights"],
  },
  {
    canonical: "Customer analytics",
    category: "Marketing & Analytics",
    aliases: [
      "customer analytics",
      "customer return behavior",
      "customer insights",
      "customer behavior",
      "customer cohort analysis",
    ],
    titleKeywords: ["customer analyst", "customer analytics", "insights analyst"],
  },
  {
    canonical: "Logistics analytics",
    category: "Retail & Operations",
    aliases: [
      "logistics analytics",
      "delivery routes",
      "on-time fulfillment",
      "fulfillment reporting",
      "route analytics",
    ],
    titleKeywords: ["logistics analyst", "supply chain analyst"],
  },
  {
    canonical: "Test automation",
    category: "Engineering",
    aliases: [
      "test automation",
      "playwright",
      "cypress",
      "regression tests",
      "automated tests",
      "automated checkout tests",
    ],
    titleKeywords: ["qa", "test engineer", "automation engineer"],
  },
  {
    canonical: "Mobile development",
    category: "Engineering",
    aliases: [
      "mobile development",
      "mobile app",
      "flutter",
      "react native",
      "mobile application",
    ],
    titleKeywords: ["mobile", "ios", "android"],
  },
  {
    canonical: "Cloud platforms",
    category: "Engineering",
    aliases: ["cloud platforms", "azure", "aws", "google cloud", "cloud infrastructure"],
    titleKeywords: ["cloud", "platform engineer", "infrastructure"],
  },
  {
    canonical: "Assortment planning",
    category: "Retail & Operations",
    aliases: [
      "assortment planning",
      "seasonal assortment",
      "category planning",
      "product assortment",
    ],
    titleKeywords: ["category planner", "merchandising", "assortment"],
  },
  {
    canonical: "Pricing strategy",
    category: "Finance",
    aliases: [
      "pricing strategy",
      "markdown pricing",
      "markdown optimization",
      "price optimization",
    ],
    titleKeywords: ["pricing", "commercial finance"],
  },
  {
    canonical: "E-commerce platforms",
    category: "Engineering",
    aliases: ["e-commerce platforms", "ecommerce platforms", "shopify", "online store platform"],
    titleKeywords: ["e-commerce", "ecommerce"],
  },
  {
    canonical: "Email marketing",
    category: "Marketing & Analytics",
    aliases: ["email marketing", "email campaigns", "email journeys"],
    titleKeywords: ["email marketing", "crm", "campaign"],
  },
  {
    canonical: "Data preparation",
    category: "Data & ML",
    aliases: ["data preparation", "power query", "query editor"],
    titleKeywords: ["data preparation", "etl", "analytics"],
  },
];

export const SKILL_ADJACENCY: AdjacencyEdge[] = [
  {
    from: "React",
    to: "Data visualisation",
    weight: 0.72,
    weeksToLearn: 1,
    learningPath: "Build interactive charts with Recharts/Visx in React (1-week sprint module)",
  },
  {
    from: "SQL",
    to: "Data visualisation",
    weight: 0.6,
    weeksToLearn: 2,
    learningPath: "Connect SQL queries to Looker Studio / Power BI dashboards (2 weeks)",
  },
  {
    from: "Java",
    to: "ETL",
    weight: 0.6,
    weeksToLearn: 2,
    learningPath: "Batch & stream pipeline patterns + Airflow operator basics (2 weeks)",
  },
  {
    from: "SQL",
    to: "ETL",
    weight: 0.65,
    weeksToLearn: 2,
    learningPath: "SQL warehouse transforms (dbt/Airflow DAGs) from POS tables (2 weeks)",
  },
  {
    from: "Python",
    to: "Time-series forecasting",
    weight: 0.68,
    weeksToLearn: 2,
    learningPath: "Applied Prophet & ARIMA demand forecasting workshop (2 weeks)",
  },
  {
    from: "Machine learning",
    to: "Time-series forecasting",
    weight: 0.75,
    weeksToLearn: 2,
    learningPath: "Seasonal decomposition, ARIMA & forecast error metrics (MAPE/RMSE) (2 weeks)",
  },
  {
    from: "Python",
    to: "ETL",
    weight: 0.62,
    weeksToLearn: 2,
    learningPath: "Python ETL pipelines with pandas & Airflow DAG scheduling (2 weeks)",
  },
  {
    from: "Figma",
    to: "User research",
    weight: 0.65,
    weeksToLearn: 2,
    learningPath: "Structured usability interviews & prototype testing sprint (2 weeks)",
  },
  {
    from: "Financial modelling",
    to: "Time-series forecasting",
    weight: 0.55,
    weeksToLearn: 3,
    learningPath: "Translating cash-flow/budget forecasting to retail SKU demand models (3 weeks)",
  },
  {
    from: "Campaign management",
    to: "Stakeholder management",
    weight: 0.6,
    weeksToLearn: 1,
    learningPath: "Cross-team milestone tracking & executive reporting cadence (1 week)",
  },
  {
    from: "SQL",
    to: "Customer analytics",
    weight: 0.72,
    weeksToLearn: 2,
    learningPath: "Build customer cohorts, retention measures, and repeat-purchase views from warehouse tables (2 weeks)",
  },
  {
    from: "Data visualisation",
    to: "Customer analytics",
    weight: 0.62,
    weeksToLearn: 2,
    learningPath: "Translate customer dashboards into cohort and lifecycle analysis (2 weeks)",
  },
  {
    from: "Marketing automation",
    to: "Customer segmentation",
    weight: 0.68,
    weeksToLearn: 1,
    learningPath: "Create behavior-based loyalty segments and validate them with campaign data (1 week)",
  },
  {
    from: "Inventory planning",
    to: "Demand planning",
    weight: 0.7,
    weeksToLearn: 2,
    learningPath: "Add demand signals and service-level targets to existing replenishment plans (2 weeks)",
  },
  {
    from: "Python",
    to: "Logistics analytics",
    weight: 0.7,
    weeksToLearn: 2,
    learningPath: "Model route and fulfillment KPIs from shipment and store-transfer data (2 weeks)",
  },
  {
    from: "SQL",
    to: "Logistics analytics",
    weight: 0.65,
    weeksToLearn: 2,
    learningPath: "Build delivery reliability and fulfillment reports from logistics tables (2 weeks)",
  },
  {
    from: "API development",
    to: "Point-of-sale systems",
    weight: 0.62,
    weeksToLearn: 2,
    learningPath: "Integrate retail APIs with POS event and order-status contracts (2 weeks)",
  },
  {
    from: "Mobile development",
    to: "API development",
    weight: 0.58,
    weeksToLearn: 2,
    learningPath: "Design and test REST endpoints for mobile order workflows (2 weeks)",
  },
  {
    from: "Supplier management",
    to: "Demand planning",
    weight: 0.55,
    weeksToLearn: 2,
    learningPath: "Combine supplier lead times and fill rates with seasonal demand plans (2 weeks)",
  },
  {
    from: "Data preparation",
    to: "SQL",
    weight: 0.6,
    weeksToLearn: 1,
    learningPath: "Move spreadsheet query steps into repeatable SQL transformations (1 week)",
  },
  {
    from: "Campaign management",
    to: "Marketing automation",
    weight: 0.7,
    weeksToLearn: 1,
    learningPath: "Configure lifecycle triggers, audience rules, and campaign measurement (1 week)",
  },
];

/** Normalize any raw skill string or alias into its canonical taxonomy name. */
export function normalizeSkillName(raw: string): string {
  const cleaned = raw.trim().toLowerCase();
  if (!cleaned) return raw.trim();

  for (const def of SKILL_TAXONOMY) {
    if (def.canonical.toLowerCase() === cleaned) return def.canonical;
    if (def.aliases.some((alias) => alias === cleaned)) return def.canonical;
  }

  // Fallback substring match for compound phrases like "ReactJS 18"
  for (const def of SKILL_TAXONOMY) {
    if (
      def.aliases.some(
        (alias) => alias.length >= 4 && (cleaned.includes(alias) || alias.includes(cleaned))
      )
    ) {
      return def.canonical;
    }
  }

  // Title-case unknown skills cleanly
  return raw.trim();
}

export function getSkillDefinition(canonical: string): SkillDefinition | undefined {
  return SKILL_TAXONOMY.find(
    (d) => d.canonical.toLowerCase() === canonical.trim().toLowerCase()
  );
}

export function levelToNumber(level: LevelLabel): ProficiencyLevel {
  if (level === "advanced") return 3;
  if (level === "intermediate") return 2;
  return 1;
}

export function numberToLevel(num: ProficiencyLevel): LevelLabel {
  if (num >= 3) return "advanced";
  if (num === 2) return "intermediate";
  return "beginner";
}

export function getAdjacentEdgesTo(targetSkill: string): AdjacencyEdge[] {
  const canonical = normalizeSkillName(targetSkill);
  return SKILL_ADJACENCY.filter(
    (edge) => edge.to.toLowerCase() === canonical.toLowerCase()
  );
}
