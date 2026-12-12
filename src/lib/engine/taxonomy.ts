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
