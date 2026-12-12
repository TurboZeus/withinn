# Within — Human Capital Exchange

**Track:** Human Capital Exchange (Track 2)  
**Team:** Redteam  
**Members:** Shivam & Team Redteam  

## What it does

**Within** (*"The talent you're hiring for is already within"*) is an evidence-backed internal skills intelligence and talent mobility platform for **Nimbus Retail**. Given a plain-language project brief, it extracts required roles and skills, uncovers hidden internal talent from shipped project history and certifications (even when job titles don't mention the skill), filters by real availability, and recommends **Staff / Move / Train / Hire** with transparent reasoning and human-in-the-loop approval.

## Demo

- **Live production URL:** https://redteam-pi.vercel.app
- **Live local URL:** `http://localhost:3000`
- **Persona routes:**
  - `/` — Editorial Landing Page & Live Benchmark Snapshot
  - `/studio` — Project Staffing Studio (1-click Nimbus Retail *Demand forecasting dashboard* scenario)
  - `/talent` — Talent Directory & Unstructured CV Parser
  - `/gaps` — Company Skill Gaps, Learning Paths & ROI Calculator
  - `/my-passport` — Employee Self-Service Skill Passport & Project Interest Portal
  - `/metrics` — Live Evaluation Benchmark, Guardrails & Real/Mocked Transparency

## How to run

```bash
git clone https://github.com/TurboZeus/Redteam.git
cd Redteam
npm install
npm test
npm run eval
npm run dev
```

Required environment variables (names only, no values — runs 100% offline with zero keys required):

- `GEMINI_API_KEY` *(optional)* — not required for core deterministic extraction/matching

## How it works

1. **Skill Extraction & Normalization (`src/lib/engine/extractor.ts`, `src/lib/engine/taxonomy.ts`):** Normalizes aliases (`ReactJS`, `React.js` → `React`; `ARIMA`, `Prophet` → `Time-series forecasting`; `PostgreSQL` → `SQL`) and attaches exact source excerpts.
2. **Evidence-Weighted Scoring (`src/lib/engine/matcher.ts`):** Weights shipped `project_history` (`1.0x`) and `certification` (`0.85x`) above `self_report` (`0.45x`), checks remaining availability (`0%` capacity candidates like `e005` are explicitly flagged rather than staffed), detects **Hidden Talent** whose job title lacks the required skill keywords (`e001`, `e003`, `e006`, `e008`), and prevents double-booking across roles.
3. **Train / Move / Hire Advisor (`src/lib/engine/advisor.ts`):** Uses a skill adjacency graph to recommend workload reallocation (`e002`) or short upskilling paths vs. external contractor hiring, with contractor savings estimates.
4. **Responsible-Data Guardrails (`src/lib/engine/guardrails.ts`):** Strips protected attributes (gender, age, religion, caste, disability, marital status) and rejects surveillance inputs before scoring; requires explicit human approval for every assignment.

## Demo scenario coverage

| Step in the track's demo scenario | Done | Notes |
|-----------------------------------|------|-------|
| 1. Project lead enters brief in plain language | Yes | `/` Staffing Studio with 1-click Nimbus Retail preset & free-text editor |
| 2. System extracts required skills and levels | Yes | `parseProjectBrief()` extracts Data engineer, Forecasting specialist, Frontend developer, Retail domain expert |
| 3. Returns internal candidates with evidence & availability | Yes | Every candidate card displays exact project/cert quote + availability vs. required allocation |
| 4. Non-obvious hidden talent surfaced | Yes | Surfaces `e001` (Finance Analyst → ARIMA/Prophet forecasting) and `e003` (Customer Support → React/Figma); skips `e005` (0% avail) |
| 5. Shows remaining gap & Train/Move/Hire advice | Yes | Recommends workload move/reallocation for `e002` (20% vs 50% needed) and micro-upskill for Data visualisation |
| 6. Lead sees internal fill vs. external hire summary | Yes | KPI strip shows roles filled internally, hidden talent count, external hires needed, and contractor savings |

## Metric

- **Metric:** CV Skill Extraction Precision / Recall / F1, Top-3 Match Agreement, Internal Fill Rate, Hidden Talent Rate (`npm run eval`)
- **Result:** Extraction Precision **100%**, Recall **100%**, F1 **100%**; Top-3 Match Agreement **100%** (20/20 expected candidates); Internal Fill Rate **100%** (15/15 roles filled internally or move/train); Hidden Talent Rate **66.7%** (10/15 selected candidate-role recommendations).
- **How we measured it:** Automated TypeScript benchmark (`src/lib/eval/run-eval.ts`) against 20 synthetic hand-labeled CVs (`data/eval/labeled-cvs.json`) and 10 benchmark role queries (`data/eval/benchmark-projects.json`). Staffing metrics use 30 synthetic employee profiles and all 15 roles across the five projects in `data/projects.json`.

## What is real and what is mocked

| Part | Real / Mocked | Notes |
|------|---------------|-------|
| Skill extraction & alias normalization | Real | Live TypeScript NLP + taxonomy matching in `src/lib/engine/` |
| Evidence-weighted matching & team builder | Real | Live scoring, availability gating, and hidden-talent detection |
| Evaluation metrics (`npm run eval`) | Real | Computed dynamically against `data/eval/` datasets |
| Employee self-service updates & approvals | Real | Persisted locally to `data/employees.json` and `data/approvals.json` |
| HRMS / Jira / GitHub live integrations | Mocked | Preloaded with HackNova synthetic JSON; manual CV/project intake works live |

## Data sources

| Source | Licence or terms | How we used it |
|--------|------------------|----------------|
| HackNova 2026 starter dataset (`sample-data/human-capital-exchange/`) | Hackathon synthetic starter data | Seeded `data/employees.json` and `data/projects.json` |
| Synthetic labeled CVs & benchmark roles (`data/eval/`) | Original synthetic data created for this project | Used strictly for automated precision/recall/match evaluation |

## Business model

- **Buyer & Daily Users:** Bought by **HR / VP People** (with COO/CFO ROI sign-off); used weekly by **Project Leads** (staffing), **L&D** (upskilling), and **Employees** (Skill Passport & internal gigs).
- **Pricing:** SaaS per active employee/month (e.g., ₹250–₹400/employee/month; ~₹18,000/month for a 60-person company like Nimbus Retail).
- **ROI:** Avoiding even **one** external 12-week contractor (~₹3.5L) pays for ~19 months of the platform.
- **Day-1 Data & Adoption:** Connects to HRMS (org chart & availability), Jira/Linear (project history), and GitHub/LMS (shipped artifacts & certs). Employees keep profiles updated because it unlocks internal stretch projects and career credit without workplace surveillance.

## Next steps

- Expand `data/employees.json` to 30+ synthetic employees and `data/eval/` to 20 CVs / 10 benchmark projects.
- Add optional Gemini/OpenAI structured extraction fallback for novel domains beyond the taxonomy.
- Add OAuth/SSO + read-only Jira & GitHub PR summary connectors.
