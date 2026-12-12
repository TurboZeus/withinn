# Withinn

**Track:** Human Capital Exchange (Track 2)  
**Team:** Red-team  
**Members:** Shivam & Team Redteam  

## What it does

**Withinn** (*"The talent you're hiring for is already withinn"*) is an evidence-backed internal skills intelligence platform. Given a plain-language project brief, it extracts required roles and skills, uncovers hidden internal talent from shipped project history and certifications, gates matches by real availability, and recommends **Staff / Move / Train / Hire** with transparent reasoning and human approval.

## Demo

- **Live URL:** https://withinn-app.vercel.app
- **demo video:** https://drive.google.com/file/d/1BvuyhAl7st8cP-p90UciYRRNMgw08KM7/view?usp=sharing
- **Routes:**
  - `/` — Interactive 3D skill-lattice landing page & live before/after example
  - `/studio` — Project Staffing Studio (plain-language intake, 1-click CSV shortlist export, human approval)
  - `/talent` — Talent Directory & Unstructured CV Parser
  - `/gaps` — Company Skill Gaps, Learning Paths & ROI Calculator
  - `/my-passport` — Employee Skill Passport (confirm/dispute skills, availability, project interest)
  - `/metrics` — Live Evaluation Benchmark & Guardrails Audit

## How to run

```bash
git clone https://github.com/TurboZeus/withinn.git
cd withinn
npm install
npm test
npm run eval
npm run build
```

Required environment variables: **None** (runs with zero external API keys).

## How it works

1. **Extraction & Normalization (`src/lib/engine/extractor.ts`, `src/lib/engine/taxonomy.ts`):** Normalizes skill aliases (`ReactJS` / `React.js` → `React`, `ARIMA` / `Prophet` → `Time-series forecasting`, `PostgreSQL` → `SQL`) and attaches exact source excerpts.
2. **Evidence-Weighted Matching (`src/lib/engine/matcher.ts`):** Weights shipped `project_history` (`1.0x`) and `certification` (`0.85x`) above `self_report` (`0.45x`), skips `0%` availability candidates (`e005`), flags hidden talent whose job titles omit the required skill (`e001`, `e003`, `e006`, `e008`), and prevents double-booking across roles.
3. **Train / Move / Hire Advisor (`src/lib/engine/advisor.ts`):** Uses a skill adjacency graph to recommend workload reallocation (`e002`) or upskilling paths vs. external contractor hiring.
4. **Guardrails (`src/lib/engine/guardrails.ts`):** Strips protected attributes (gender, age, religion, caste, disability, marital status) and rejects surveillance inputs before scoring; requires explicit human approval.

## Demo scenario coverage (Example: Nimbus Retail)

| Step in the track's demo scenario | Done | Notes |
|-----------------------------------|------|-------|
| 1. Project lead enters brief in plain language | Yes | `/studio` plain-language brief intake & example presets |
| 2. System extracts required skills and levels | Yes | `parseProjectBrief()` extracts Data engineer, Forecasting specialist, Frontend developer, Retail domain expert |
| 3. Returns internal candidates with evidence & availability | Yes | Every candidate card displays exact project/cert quotes + availability vs. allocation |
| 4. Non-obvious hidden talent surfaced | Yes | Surfaces `e001` (Finance Analyst → ARIMA/Prophet) and `e003` (Support → React/Figma); skips `e005` (`0%` avail) |
| 5. Shows remaining gap & Train/Move/Hire advice | Yes | Recommends workload reallocation for `e002` (`20%` vs `50%` needed) with `Move / Train / Hire` timelines |
| 6. Lead sees internal fill vs. external hire summary | Yes | KPI strip shows internal fill %, hidden talent count, external hires needed, savings, and 1-click CSV export |

## Metric

- **Metric:** Extraction Precision / Recall / F1, Top-3 Match Agreement, Internal Fill Rate, Hidden Talent Rate (`npm run eval`)
- **Result:** Extraction Precision **100%**, Recall **100%**, F1 **100%**; Top-3 Match Agreement **100%** (20/20 expected candidates); Internal Fill Rate **100%** (15/15 roles across 5 projects); Hidden Talent Rate **66.7%** (10/15 selected recommendations).
- **How we measured it:** Automated TypeScript benchmark (`src/lib/eval/run-eval.ts`) across 20 synthetic hand-labeled CVs (`data/eval/labeled-cvs.json`), 10 benchmark role queries (`data/eval/benchmark-projects.json`), and 30 synthetic employees (`data/employees.json`).

## What is real and what is mocked

| Part | Real / Mocked | Notes |
|------|---------------|-------|
| Skill extraction & alias normalization | Real | Deterministic TypeScript NLP + taxonomy matching in `src/lib/engine/` |
| Evidence-weighted matching & team builder | Real | Live scoring, availability gating, and hidden-talent detection |
| Evaluation benchmark (`npm run eval`) | Real | Computed dynamically against `data/eval/` datasets |
| Runtime updates & CSV export | Real | Updates persist locally in `data/` or in `/tmp` + memory on serverless |
| HRMS / Jira / GitHub live sync | Mocked | Preloaded with synthetic JSON; manual CV/project intake runs live |

## Data sources

| Source | Licence or terms | How we used it |
|--------|------------------|----------------|
| HackNova 2026 starter dataset (`sample-data/human-capital-exchange/`) | Hackathon synthetic starter data | Seeded `e001`–`e008` and `p001`–`p002` |
| Extended synthetic profiles & eval sets (`data/`) | Original synthetic data created for this project | Added `e009`–`e030`, `p003`–`p005`, 20 labeled CVs, and 10 benchmark roles |

## Business model

- **Buyer & Users:** Bought by **HR / VP People**; used by **Project Leads** (staffing), **L&D** (upskilling), and **Employees** (Skill Passport & internal mobility).
- **Pricing:** SaaS at ₹250–₹400/employee/month (~₹18,000/month for a 60-person company).
- **ROI:** Avoiding one external 12-week contractor (~₹3.5L) covers ~19 months of subscription cost.
- **Day-1 Data & Adoption:** Connects to HRMS (availability), Jira/Linear (project history), and GitHub/LMS (shipped work & certs). Employees keep profiles updated to unlock internal stretch projects without workplace surveillance.

## Next steps

- Connect PostgreSQL / Neon for durable multi-user persistence across serverless instances.
- Add read-only OAuth connectors for Jira, Linear, and GitHub PR summaries.
- Add optional LLM fallback for novel domain extraction outside the core taxonomy.
