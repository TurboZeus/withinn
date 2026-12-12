# HackNova 2026 — Track 2: Human Capital Exchange
## Master Build & Judging-Maximization Roadmap (`Redteam`)

> **Goal:** Build a live, evidence-backed **Skills Intelligence & Internal Talent Mobility** platform for **Nimbus Retail** (and any mid-size org) that uncovers hidden internal talent, respects availability and fairness constraints, quantifies **Train vs. Move vs. Hire**, and scores 10/10 across every HackNova 2026 judging criterion.
>
> **How to use this document:** Both **GitHub Copilot** and **Antigravity** share this spec as the single source of truth for architecture, data contracts, scoring logic, UI flows, and task ownership.

---

## 1. Judging Criteria Alignment Matrix

From `JUDGING.md` and `problem-statements/02-human-capital-exchange.md`:

| Criterion | Weight | What Judges Score | How Our Build Wins Full Marks |
|---|---:|---|---|
| **Problem fit** | **25%** | Solves the stated problem for all 4 personas; runs the Nimbus Retail demo end-to-end | Dedicated views for **Project Lead**, **HR / L&D**, **Employee**, and **Leadership**; 1-click live **Nimbus Retail** scenario covering all 6 steps. |
| **Working product** | **25%** | Runs live; clear boundary between real logic and mocked integrations | Real Next.js + TypeScript full-stack app with persistent local JSON/SQLite store, live extraction, live matching, live interactive edits, and an explicit **Integration Status** badge showing what is Real vs. Mocked. |
| **Quality of core logic** | **20%** | Correct, explained, and measured skill inference & matching | Hybrid NLP + canonical taxonomy + skill adjacency graph + evidence-weighted proficiency + availability-gated ranking + **automated evaluation suite** reporting Precision/Recall, Hidden Talent Rate, and Internal Fill Rate on 20 labeled CVs & 10 test projects. |
| **Business viability** | **15%** | Clear buyer, pricing, ROI, day-1 data, adoption loop | Built-in **ROI & Savings Calculator** (external contractor fees avoided vs. internal move/train cost), SaaS per-employee pricing model, day-1 integration roadmap (HRMS/Jira/GitHub), and employee self-service incentives. |
| **Responsible use of data** | **10%** | Legal sources, privacy, fairness, guardrails | 100% synthetic data; **Evidence badge on every skill**; strict **Protected-Attribute Filter**; **Human-in-the-loop "Recommend → Approve" workflow**; **Employee Self-Correction Portal**; **Zero-Surveillance pledge** (no DM/activity tracking). |
| **Presentation** | **5%** | Clear, honest, on time | Built-in **"Judge Demo Mode"** walkthrough bar + `README.md` matching `SUBMISSION_TEMPLATE.md` with exact metrics, honest mock table, and data licences. |

### Mandatory Demo Checklist (Must Be Visible Live)
1. **End-to-end Nimbus Retail demo scenario** (all 6 steps live, no slides/video fallback).
2. **At least one measured metric with real numbers and method** (we will display **3 live-computed metrics** from our `/eval` benchmark).
3. **Explicit Real vs. Mocked table** (visible both in `README.md` and in an in-app "System & Data Transparency" drawer).
4. **Documented legal data sources** (HackNova starter JSON + our synthetic extensions + open skill taxonomy).

---

## 2. Maximizing Adoption & Usage (Avoiding the "HR Shelfware" Trap)

Track 2 warns against building *"a CV parser with a search box"* or *"treating people as rows"*. To maximize real-world usage across all 4 personas:

1. **For Project Leads (Speed + Trust):**
   - Plain-language project brief intake (paste an email/RFP/Slack brief → auto-extracts roles, skills, proficiency, and allocation %).
   - **"Why this person?"** explainability cards: shows matched skills, exact project/cert quote as evidence, availability fit, and missing skills—never a bare score.
   - **Whole-Team Builder:** Optimizes the entire 4-person squad simultaneously so one star employee isn't double-booked across two roles.
2. **For Employees (Why they actually keep profiles updated):**
   - **Zero-surveillance transparency:** Employees log into their **My Skill Passport** view, see *exactly* what projects/certs gave them credit, can **confirm, dispute, or add evidence**, and control visibility.
   - **Opportunity Radar:** Employees see open internal projects matching 60%+ of their skills or adjacent skills and click **"Express Interest"** (turning staffing into career growth, not top-down assignment).
3. **For HR / L&D (Org-wide visibility):**
   - **Company Skill Heatmap & Gap Matrix:** Planned project demand vs. verified internal supply across departments/locations (Bhopal, Indore, Jabalpur).
   - **Adjacency & Learning Paths:** Shows who is 1 short course away (e.g., 2–3 weeks) vs. who needs an external hire.
4. **For Leadership (Budget & Staffing Decisions):**
   - **Train / Move / Hire Decision Engine:** Every unfilled or partially-filled role outputs concrete time-to-productivity, estimated cost (e.g., contractor/recruiter fee vs. internal upskilling), and readiness %.

---

## 3. Core Architecture & Tech Stack

> **Environment note:** Local environment has `node v26.13.1`, `npm 11.20.0`, and `git 2.56.1` (Python is not on PATH). A **TypeScript full-stack Next.js** app runs cleanly with a single `npm install && npm run dev` command and zero cross-runtime friction.

- **Framework:** Next.js (App Router, TypeScript, Tailwind CSS)
- **Persistence:** JSON-backed store in `data/` (zero-setup, deterministic reset for live demos, persists employee self-corrections & manager approvals during runtime)
- **Core Intelligence (`src/lib/engine/`):**
  - `taxonomy.ts` — Canonical skill dictionary + alias normalization (`ReactJS` / `React.js` / `React` → `React`) + skill adjacency graph (`ARIMA`/`Prophet` ↔ `Time-series forecasting`, `PostgreSQL` → `SQL`, `Airflow` ↔ `ETL`, `Looker Studio`/`Power BI` → `Data visualisation`)
  - `extractor.ts` — Deterministic NLP/phrase + pattern extractor with **optional LLM enhancement** (if `GEMINI_API_KEY` or `OPENAI_API_KEY` is present in `.env`, enriches extraction; otherwise runs 100% deterministically offline so the live demo *never* fails due to API rate limits or Wi-Fi!)
  - `matcher.ts` — Evidence-weighted scoring, hidden-talent detector, availability feasibility check, and team-level assignment optimizer
  - `advisor.ts` — Gap analysis + **Train / Move / Hire** recommendation engine with time, cost, and learning-path generator
  - `guardrails.ts` — Protected-attribute scrubber (strips/blocks age, gender, religion, caste, disability, or proxies before scoring) & evidence validator
- **Evaluation Harness (`src/lib/eval/` + CLI script `npm run eval`):**
  - Runs against **20 synthetic hand-labeled CVs** + **10 benchmark projects** to compute real Precision, Recall, F1, Top-3 Match Quality, Internal Fill Rate, and Hidden Talent Rate.

---

## 4. Core Logic & Mathematical Specification (The 20% Criterion)

### A. Skill Normalization & Adjacency
- **Canonicalization:** Every raw token from CVs, project histories, certs, and project briefs is normalized via an alias map + fuzzy token match:
  - `ReactJS`, `React.js`, `reactjs` → `React`
  - `ARIMA`, `Prophet`, `time series`, `demand forecasting` → `Time-series forecasting`
  - `PostgreSQL`, `MySQL`, `SQL queries` → `SQL`
  - `Airflow`, `Kafka`, `data pipeline` → `ETL` / `Airflow`
  - `Power BI`, `Looker Studio`, `D3`, `Recharts` → `Data visualisation`
- **Adjacency Graph (`0.0 – 1.0` transferability):**
  - Example: `Python` + `Financial modelling` + `pandas` → `Time-series forecasting` (adjacency `0.65`, ~2–3 weeks upskill)
  - Example: `Java` + `SQL` → `ETL` (adjacency `0.60`)
  - Example: `scikit-learn` + `Python` → `Time-series forecasting` (adjacency `0.70`, ~2 weeks upskill)

### B. Evidence-Weighted Proficiency (Anti-"Self-Report Inflation" Rule)
Never trust unverified self-reports equally with shipped projects:
- **Source weights:**
  - `project_history` (verified shipped work): **1.00**
  - `certification` (recognized credential): **0.85**
  - `manager_review` (peer/lead endorsement): **0.80**
  - `self_reported` (employee claim only): **0.45**
- **Proficiency Level (`1 = Beginner`, `2 = Intermediate`, `3 = Advanced`):**
  - Derived from evidence weight, recency/years, and depth signals (e.g., *"Built ... handling 2 million events/day"*, *"Led ... for five years"*).
- **Mandatory Evidence Object:** Every extracted skill stores:
  ```ts
  type SkillEvidence = {
    skill: string;          // canonical name
    level: 1 | 2 | 3;       // Beginner | Intermediate | Advanced
    confidence: number;     // 0..1
    sourceType: "project" | "certification" | "manager_review" | "self_report";
    excerpt: string;        // exact quote from source text
    verifiedByEmployee: boolean;
  };
  ```

### C. Candidate Role Matching Score (Explained, Availability-Gated)
For a candidate $c$ and required role $r$:
1. **Skill Coverage ($S_{\text{direct}}$):** Weighted match across required skills comparing candidate level vs. required level (`beginner=1, intermediate=2, advanced=3`).
2. **Adjacent Potential ($S_{\text{adj}}$):** Credit (`0.5 * adjacencyWeight`) for missing skills where the candidate has a strong adjacent skill.
3. **Evidence Quality ($E$):** Average source weight of matched skills (project evidence beats self-report).
4. **Availability Factor ($A$):**
   - Let `avail = employee.availability_percent` and `req = role.allocation_percent`.
   - If `avail === 0` → **Hard Flag: Unavailable (0% capacity)** — candidate is shown in an *"Unavailable / Overbooked"* section (never ranked as ready to staff).
   - If `0 < avail < req` → **Partial Fit (Needs Reallocation / Move)** — ratio `avail / req` applies a capacity penalty and triggers a **"Move / Reallocate X% workload"** recommendation!
   - If `avail >= req` → Full capacity fit (`1.0`).
5. **Hidden Talent Flag (`isHiddenTalent`):**
   - `true` when matched required skills come from `project_history` / `certifications` **and** none of the required skill keywords appear in `employee.title`.

### D. Verification Against Starter Data (`sample-data/human-capital-exchange/`)
Our engine **must** automatically discover all planted cases without hardcoding IDs:
- **`e001` (Finance Analyst, 40% avail):** Matched to *Forecasting specialist* (needs `Time-series forecasting`, `Python`, 40% alloc) via *"Built the monthly cash-flow forecast in Python using ARIMA and Prophet"* → **Hidden Talent = TRUE, Ready Now**.
- **`e003` (Customer Support Executive, 60% avail):** Matched to *Frontend developer* (`React`, `Figma`, Google UX cert) via *"Built a small React app for the support team"* → **Hidden Talent = TRUE, Ready Now** (and adjacent/trainable on `Data visualisation` via Looker/UI background or paired with `e006`).
- **`e004` (Store Operations Manager, 30% avail):** Matched to *Retail domain expert* (`Inventory planning`, `Retail operations`, 20% alloc) via *"Led the festive-season stock planning for 12 stores for five years"* → **Ready Now**.
- **`e005` (Frontend Developer, 0% avail):** Normalized `ReactJS` → `React`, matches skills, **flagged as 0% availability (Cannot staff without reallocating current work)** — avoids the #1 common trap!
- **`e002` (Backend Engineer, 20% avail):** Matched to *Data engineer* (`Airflow`, `ETL`, `SQL` from PostgreSQL + Airflow + Kafka) → **Skill Match HIGH, Capacity GAP (has 20%, role needs 50%)** → triggers **"Move (+30% reallocation) or Pair/Hire"** recommendation!
- **`e006` (Marketing Executive, 50% avail):** Matched to *Data visualisation / SQL* (`Looker Studio`, `SQL`, `A/B testing`) → **Hidden Talent = TRUE** for `p002` Campaign analyst and adjacent support for `p001` dashboarding.
- **`e008` (HR Executive, 70% avail):** Matched to `p002` Project coordinator via Jira + Certified Scrum Master → **Hidden Talent = TRUE**.

---

## 5. Phased Build Roadmap & Copilot Collaboration Split

### Phase 1 — Foundation, Data & Core Engine (Hours 1–3)
- **Scaffold & Repo Layout:**
  - Initialize Next.js + TypeScript + Tailwind in `teams/redteam/` (or root repo + mirror into `teams/redteam/` for HackNova submission).
  - Import starter data (`employees.json`, `projects.json`) + extend with **22+ additional realistic synthetic employees** (reaching ~30 total across departments, mimicking a ~60-person company sample, including edge cases for fairness/bias testing and CV parsing).
- **Core Engine (`src/lib/engine/`):**
  - Build `taxonomy.ts`, `extractor.ts`, `matcher.ts`, `advisor.ts`, `guardrails.ts`.
  - Write unit tests verifying all planted cases (`e001`, `e002`, `e003`, `e004`, `e005`, `e006`, `e008`) pass automatically.

### Phase 2 — Core Product Experience & 4-Persona UI (Hours 3–7)
Build 5 crisp, interactive pages/tabs in one cohesive web app:
1. **`/` — Project Staffing Studio (Project Lead View + Nimbus Retail 1-Click Demo):**
   - Plain-language brief textarea + 1-click **"Load Nimbus Retail Scenario"** & **"Load Loyalty Relaunch"** presets.
   - Live extracted roles & normalized skills (editable by lead).
   - Ranked candidate cards per role with: **Match Score**, **Hidden Talent badge**, **Availability bar**, **Evidence Quotes** (highlighted source text), **Missing Skills**, and **"Recommend → Approve Assignment"** button (Human-in-the-loop!).
   - **Role & Squad Summary Panel:** Shows e.g. *3/4 roles filled internally (2 hidden talents!), 1 partial capacity move (`e002`) or 1 external/upskill gap* + external hire cost saved.
2. **`/talent` — Employee Directory & Evidence Explorer (HR View):**
   - Search by skill (normalizes synonyms live!), filter by department/availability, click any employee to inspect their **Evidence Graph** (projects vs. certs vs. self-reports).
   - **Add / Parse CV or Project Update:** Paste raw resume/project text → live skill extraction preview → add to talent pool.
3. **`/gaps` — Company Skill Gaps & Train/Move/Hire Advisor (HR & Leadership View):**
   - Demand vs. Supply heatmap across all planned projects (`p001`, `p002`, + custom projects).
   - **Train / Move / Hire Comparison Matrix:** Shows exact weeks, estimated INR/USD cost, internal candidates with **Adjacent Skills** + concrete **Learning Paths** (e.g., `e003` React → React + Recharts/Data Vis in 1–2 weeks).
   - **ROI Calculator:** Interactive slider showing cost avoided vs. hiring external contractors.
4. **`/my-passport` — Employee Self-Service Portal (Employee View):**
   - Switch active employee (e.g. view as `Employee A`, `Employee C`, `Employee E`).
   - View inferred skills & sources, **Confirm / Correct / Flag** inaccurate skills, update availability %, and browse **Matching Internal Projects** to **"Express Interest"**.
5. **`/metrics` — Live Benchmark, Guardrails & Transparency (Judges View):**
   - Runs the real evaluation dataset in-browser / via API and prints **Extraction Precision & Recall**, **Hidden Talent Rate**, **Internal Fill Rate**, and **Top-3 Match Agreement**.
   - Shows the **Guardrails Audit Log** (proving zero protected attributes are ingested or scored), **Real vs. Mocked** table, and **Data Sources**.

### Phase 3 — Evaluation Dataset, Polish & Submission Prep (Hours 7–10)
- Create **20 synthetic hand-labeled CVs** (`data/eval/labeled-cvs.json`) + **10 benchmark projects** (`data/eval/benchmark-projects.json`).
- Run `npm run eval` and capture exact measured numbers into `README.md`.
- Complete `README.md` using `SUBMISSION_TEMPLATE.md` (exact run commands, env vars, architecture diagram, 6-step Nimbus Retail table, metrics, mocked vs. real table, business model, next steps).
- Rehearse a tight **3–4 minute live demo script** hitting every judging bullet.

---

## 6. Division of Labor: Antigravity + GitHub Copilot

To avoid merge conflicts and move twice as fast, split work cleanly along module boundaries:

| Owner | Owned Modules / Files | Responsibilities |
|---|---|---|
| **GitHub Copilot** *(or parallel branch)* | `data/` + `src/lib/engine/taxonomy.ts` + `src/lib/eval/` | 1. Expand synthetic dataset (`employees.json` to 30 employees, `projects.json` to 5 projects).<br>2. Build rich skill alias dictionary & adjacency graph (`taxonomy.ts`).<br>3. Author `20` hand-labeled CVs & `10` human-ranked benchmark projects + `npm run eval` script. |
| **Antigravity** | `src/lib/engine/` (`extractor`, `matcher`, `advisor`, `guardrails`) + `src/app/` UI + `README.md` | 1. Scaffold Next.js App Router + TypeScript + Tailwind.<br>2. Implement evidence-weighted matching, team optimizer, Train/Move/Hire engine, and protected-attribute guardrails.<br>3. Build all 5 persona views, API routes, unit tests, and final `SUBMISSION_TEMPLATE.md` README. |

### Shared TypeScript Contract (Do Not Break)
Both sides code against `src/lib/types.ts`:
- `Employee`: `id`, `name`, `title`, `department`, `location`, `years_at_company`, `availability_percent`, `self_reported_skills`, `project_history`, `certifications`, `extracted_skills?: SkillEvidence[]`
- `Project`: `id`, `name`, `company`, `description`, `duration_weeks`, `roles: ProjectRole[]`
- `MatchResult`: `employeeId`, `roleName`, `totalScore`, `skillScore`, `evidenceScore`, `availabilityFit`, `isHiddenTalent`, `matchedSkills`, `missingSkills`, `adjacentMatches`, `recommendation: "staff_now" | "move_reallocate" | "train_upskill" | "unavailable"`

---

## 7. Next Immediate Action
1. Confirm folder structure: build directly in repo root + `teams/redteam/` export (or inside `teams/redteam/` from day one).
2. Scaffold Next.js app (`src/lib/types.ts` first) so Copilot and Antigravity can build in parallel against the exact same interfaces.
