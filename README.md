# SKY CODE — AquaLedger AI

**Every drop. Equal chance.**  
Portfolio website for **Team SKY CODE** (HACKSPRINT 3.0 · 2027), presenting **AquaLedger AI** — a proposed offline-first groundwater intelligence platform for fairer, more resilient water allocation.

Built by five Information Technology students at **Rathinam Technical Campus, Coimbatore, India**.

---

## Highlights

- **Zero build step** — pure HTML5, CSS3, and vanilla JavaScript. Open `index.html` directly in any modern browser.
- **Interactive Digital Twin Lab** — adjust daily synthetic water inflow, recharge, and farmer demand to see live budget, coverage percentage, scarcity status, tank level animation, and proportional allocation updates.
- **Light & Dark Themes** — loads in light theme by default with a session toggle in the header.
- **Responsive Across All Screens** — tuned breakpoints for widescreen (`1560px+`), laptop, tablet (`≤ 1050px`, `≤ 900px`), mobile (`≤ 760px`, `≤ 560px`), extra-small phones (`≤ 390px`), and short landscape screens.
- **Motion & Accessibility** — subtle scroll reveals, 3D hero parallax (desktop pointer devices), keyboard-friendly navigation drawer, skip link, ARIA labels, and full `prefers-reduced-motion` support.
- **Offline-Ready Assets** — all team portraits and logos are stored locally as optimized `.webp` files; Google Fonts (`Syne` & `Cabin`) include system fallbacks.

---

## Core Concept: AquaLedger AI

| Module | Focus | Summary |
| :--- | :--- | :--- |
| **01 / Intelligence** | Dynamic water budget | Estimates available water from sensor readings, extraction, and recharge assumptions with visible uncertainty. |
| **02 / Equity** | Fair water credits | Allocates water against community demand and estimated supply, tracking usage and flagging excess consumption. |
| **03 / Simulation** | Digital twin | Tests drought, recharge, and pumping scenarios in a virtual well before changing real-world schedules. |
| **04 / Resilience** | Offline-first workflow | Plans for local data storage and deferred sync; backup power and physical monitoring remain deployment needs. |

Aligned with **UN SDG 06 — Clean Water & Sanitation**.

---

## Interactive Digital Twin Model

The built-in scenario lab models a **one-day synthetic water budget** (`WELL 01 · CONCEPT MODEL`):

- **Allocatable Budget:** `floor((startingWater + recharge) × 0.80)` (retains a **20%** illustrative reserve)
- **Demand Coverage:** `min(allocatableBudget, combinedDemand) / combinedDemand`
- **Status Thresholds:**
  - `DEMAND MET` (≥ 100% coverage)
  - `CONSTRAINED` (65% – 99% coverage)
  - `SCARCITY` (< 65% coverage)
  - `NO DEMAND` (when combined demand is `0 L`)
- **Proportional Allocation (3 example farmers):**
  - Farmer A — **40%**
  - Farmer B — **35%**
  - Farmer C — **25%**

> **Note:** The digital twin uses **synthetic inputs**, not live IoT telemetry. It is an illustrative concept model — not a calibrated hydrogeological model, AI prediction, or safe pumping recommendation.

---

## Project Structure

```text
Aqualedger_Portfolio/
├── index.html                   # Semantic HTML5 markup & section layout
├── css/
│   └── styles.css               # Theme tokens, layout, animations & responsive rules
├── js/
│   └── main.js                  # Theme toggle, mobile menu, scroll UI, 3D tilt & digital twin logic
├── assets/
│   ├── aqualedger-logo.webp     # Project emblem & favicon
│   ├── hacksprint-logo.webp     # HACKSPRINT 3.0 event logo
│   ├── team-vishnu.webp         # Team portrait
│   ├── team-saranya.webp        # Team portrait
│   ├── team-yeshwanthear.webp   # Team portrait
│   ├── team-monishka.webp       # Team portrait
│   └── team-surekha.webp        # Team portrait
├── README.md                    # Project documentation
└── README.txt                   # Original quick-note summary
```

---

## Getting Started

### Option 1: Open directly
Clone the repository and open `index.html` in a modern browser:

```bash
git clone https://github.com/Vishnx2715/aqualedger_ai.git
cd aqualedger_ai
```

Then double-click `index.html` (or open it via `File → Open File` in your browser).

### Option 2: Run with a local static server
```bash
# Using Python
python -m http.server 8000

# Or using Node.js
npx serve .
```

Then visit `http://localhost:8000`.

---

## Roadmap

| Phase | Milestone | Description | Status |
| :---: | :--- | :--- | :--- |
| **01** | Discover & design | Define community needs, data requirements, allocation rules, and system architecture. | Concept & planning |
| **02** | Simulate & prototype | Build virtual IoT feeds, water budget engine, usage ledger, and interactive dashboard. | Prototype target |
| **03** | Test & strengthen | Validate allocation, offline sync, anomaly alerts, and failure scenarios with synthetic data. | Validation target |
| **04** | Pilot & scale | Partner with water experts and communities; calibrate real sensors and measure outcomes. | Future field pilot |

> Milestones are planned targets, not claims of completed deployment.

---

## Team — SKY CODE

| Member | Year & Dept | Role |
| :--- | :--- | :--- |
| **Vishnu Vardhan V N** | 2nd Year · IT | Team Lead · Digital Twin & IoT Simulation Engineer |
| **Saranya A** | 2nd Year · IT | Backend Developer |
| **Yeshwanthear S** | 1st Year · IT | AI/ML & Optimisation Engineer |
| **Monishka S** | 1st Year · IT | Technical Research & Development Engineer |
| **Surekha M** | 1st Year · IT | Frontend & UI/UX Developer |

---

## Contact

- **Team Lead:** Vishnu Vardhan V N
- **Email:** [vishnuvardhanvn27@gmail.com](mailto:vishnuvardhanvn27@gmail.com) *(a copy-to-clipboard button is also included in the footer)*
- **Institution:** Rathinam Technical Campus, Coimbatore, India
- **Repository:** [github.com/Vishnx2715/aqualedger_ai](https://github.com/Vishnx2715/aqualedger_ai)

---

*© 2026 SKY CODE · AquaLedger AI*
