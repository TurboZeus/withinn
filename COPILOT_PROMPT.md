# GitHub Copilot Task Prompt — Parallel Work on `TurboZeus/Redteam`

Copy and paste the prompt below directly into **GitHub Copilot** (on `TurboZeus/Redteam`, branch `main`):

---

```text
You are working alongside Antigravity on our HackNova 2026 Track 2 ("Human Capital Exchange") Next.js + TypeScript repo (`TurboZeus/Redteam`).

### What is already built & passing on `main`
- Full Next.js 15 App Router + TypeScript + Tailwind v4 app:
  - `src/lib/types.ts` (SHARED CONTRACT — do NOT break these interfaces)
  - `src/lib/engine/taxonomy.ts`, `extractor.ts`, `matcher.ts`, `advisor.ts`, `guardrails.ts`
  - `src/lib/store.ts` and `src/lib/eval/run-eval.ts`
  - API routes in `src/app/api/{employees,projects,staffing,approvals,metrics}/route.ts`
  - 5 UI pages in `src/app/{page,talent/page,gaps/page,my-passport/page,metrics/page}.tsx`
  - Tests (`npm test`) and eval (`npm run eval`) passing.

### Your Assigned Tasks (Data, Taxonomy & Evaluation Expansion)
Please implement the following improvements WITHOUT breaking `src/lib/types.ts` or existing starter IDs (`e001`–`e008`, `p001`, `p002`):

1. **Expand Synthetic Workforce (`data/employees.json`):**
   - Keep `e001`–`e008` intact so existing Nimbus Retail planted edge cases continue passing `npm test`.
   - Add 22 new realistic synthetic employees (`e009`–`e030`) representing a 60-person retail/tech company (Nimbus Retail) across Finance, Engineering, Support, Operations, Marketing, Analytics, Supply Chain, and Product.
   - Include at least 5 more **hidden talent** cases (skills proven in `project_history` or `certifications` not obvious from `title`), 2–3 **0% availability** traps, and 2–3 **self-report-only** skills (to test evidence weighting).
   - Ensure ZERO real people's data and ZERO protected attributes (gender, age, religion, caste, disability).

2. **Expand Planned Projects (`data/projects.json`):**
   - Keep `p001` and `p002` intact.
   - Add 3 more realistic retail projects (`p003`–`p005`, e.g., POS Inventory Sync Microservice, Omnichannel Returns Portal, Supplier Margin Analytics) so the `/gaps` heatmap shows richer company-wide demand.

3. **Expand Skill Normalization & Adjacency (`src/lib/engine/taxonomy.ts`):**
   - Add aliases for cloud/backend/data tools used in `e009`–`e030` (e.g., `Docker`, `Node.js`, `dbt`, `Looker`, `Excel/VBA`, `Supply chain analytics`, `REST API`, `Next.js`).
   - Add corresponding `SKILL_ADJACENCY` edges with realistic `weeksToLearn` and `learningPath` strings.

4. **Scale Benchmark Evaluation to Full Hackathon Target (`data/eval/`):**
   - Expand `data/eval/labeled-cvs.json` from 10 to **20** synthetic hand-labeled CVs (matching the Track 2 success metric spec: *"Hand-label skills in 20 CVs. Compare with the system output"*).
   - Expand `data/eval/benchmark-projects.json` from 5 to **10** benchmark role queries with `expectedTop3Ids` and `expectedHiddenTalentIds`.

5. **Verify & Report:**
   - Run `npm test`, `npm run eval`, `npx tsc --noEmit`, and `npm run build`.
   - Update the `## Metric` section in `README.md` with the exact new numbers printed by `npm run eval`.
   - Also create a `teams/redteam/` copy or verify `README.md` matches `SUBMISSION_TEMPLATE.md`.
```
