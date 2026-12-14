# Richard Farber | Product Owner

Static, zero-backend GitHub Pages portfolio featuring the **Backlog & Requirements Triage Sandbox (v2)**.

## Directory Structure

```text
portfolio/
├── index.html                  # Landing page
├── triage/
│   └── index.html              # Backlog & Requirements Triage Sandbox + AI Eval Explorer
├── assets/
│   ├── input.css               # Tailwind CLI input directives
│   ├── styles.css              # Compiled static CSS via Tailwind CLI
│   ├── shell.js                # Shared header, persistent footer, navigation, provenance
│   ├── site.json               # Canonical links and site metadata
│   └── Richard_Farber_Resume.pdf  # Place finalized resume PDF here before publishing
├── data/
│   ├── scenarios.json          # Four invented sample triage scenarios
│   └── eval_results.json       # Offline AI triage evaluation run (copied unchanged)
└── README.md
```

## Build CSS (Tailwind CLI)

This site compiles static CSS locally with zero runtime CDN scripts. Run from inside `portfolio/`:

```bash
npx @tailwindcss/cli -i ./assets/input.css -o ./assets/styles.css --minify
```

## Local Preview

Serve the `portfolio/` directory with any static HTTP server:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080/` and `http://localhost:8080/triage/`.

## Data Provenance

- **`data/scenarios.json` (`schema_version` 2.0.0, `as_of` 2026-12-13):** Four invented sample stakeholder requests (`SAMPLE-101` through `SAMPLE-104`) covering User Story, Bug Ticket, Tech Spike, and User Story scope pushback formats. None of these are real company tickets.
- **`data/eval_results.json` (`schema_version` 2.0.0, `as_of` 2026-12-13):** Offline evaluation dataset of anonymized composite requests modeled on common triage patterns and written with fictional domains. No employer, customer, product, person, or real ticket identifiers appear in the file.

## How the Offline Evaluation Was Run

1. **Input suite:** Composite requests spanning User Story, Bug Ticket, and Tech Spike expected types stored in `data/eval_results.json`.
2. **Model execution:** Each request was sent once to `qwen2.5:14b` running locally on Ollama 0.40.22 with prompt `v2.1` verbatim (`temperature 0`, `seed 42`, `context 8192`, max 2000 output tokens, `raw_input` as the sole user message).
3. **Scoring rubric:** Every output was scored against five binary checks (`correct_type`, `correct_structure`, `gherkin_rules`, `questions_present`, `zero_hallucinations`). A record passes (`overall_pass: true`) only when all five checks equal `1`. One grader scored the run with no human or second-model review.
4. **Dynamic UI rendering:** Tab B computes all metrics, pass counts, percentages, per-type breakdowns, filter counts, run notes, and failure pattern cards dynamically from `data/eval_results.json` at page load.

## Publishing to GitHub Pages

1. Drop the finalized resume PDF into `portfolio/assets/Richard_Farber_Resume.pdf`.
2. Verify root `.gitignore` excludes `raw/`, `build/`, `private/`, `outputs.jsonl`, and `run_eval.ps1`.
3. Push the repository to GitHub and configure GitHub Pages to serve from the published site root on `main`.
4. Verify the live HTTPS site in an Incognito browser window before sharing the link.
