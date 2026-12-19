# Portfolio development plan — Computational Modeling, knowledge map, and GitHub showcases

**Status:** Proposal only. Nothing here automatically creates new research papers, generates unreviewed mathematical claims, or changes the live site.

## 1. Computational Modeling: notebook-to-publication pipeline

Current `pqb0/ComputationalModeling` material reviewed in the earlier portfolio work includes projects on a charged particle and Lorentz force, numerical Laplace methods, and several notebook-based numerical projects. Distinguish published results from coursework, technical notes, and exploratory notebooks.

A suitable `projects.yml` could hold `id`, `title`, `topic`, `repo_path`, `notebook_path`, `report_path`, `date`, `abstract`, `methods`, `illustration`, `review_status` and publication `url`. Only populate fields grounded in actual source and a manually reviewed report.

1. Clone the computational repository without committing `.venv/`. Pin dependencies and add a `.gitignore`.
2. Execute each notebook in a controlled environment and preserve a reproducibility record.
3. Extract equations, code, figures and numerical results. Draft a Quarto `.qmd` note with: Problem; Mathematical formulation; Numerical method; Implementation; Validation/error study; Results; Limitations; Reproduction.
4. Check formulas against the notebook; never invent convergence rates, accuracy figures or scientific conclusions.
5. Render a web article, optionally a PDF, only after review. Publish approved result assets.
6. Add a card with links to the technical note, notebook, repository and existing report.

Prioritize the Euler/Lorentz-force and two-dimensional Laplace projects already referenced on the website, then other notebooks after source review.

## 2. Mathematics knowledge-map automation

Preserve stable IDs, existing links and authored concept graph layout when developing a generator. Potential sources include reviewed mathematical writing, definitions, examples and Lean proof records. A generator should validate uniqueness of node IDs, link targets, graph connectivity as appropriate, and consistent metadata before writing `MJournal/graph-data.json`. Maintain a checked-in, human-approved JSON source and deterministic layout; avoid overwriting manual connections without review.

## 3. Portfolio / GitHub showcases

Keep project titles and claims source-grounded. For Leanify distinguish kernel checking, semantic review, and historical proof snapshots without unnecessary marketing/disclaimer labels. For SocleCalculator develop the mathematical explanation separately from the project listing. For Polymath Jr link only papers, posters, talks and repositories that can be independently verified and are approved for publication.

## 4. Review workflow

1. Prepare a content branch from current `main`.
2. Test internal links and missing assets; preview on desktop and mobile.
3. Review any public academic claims, external links and copyright/permissions of PDF assets.
4. Open a pull request and merge only after visual review.

This is a plan for later development, not an instruction to publish or generate unsupported mathematical claims.
