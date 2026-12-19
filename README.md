# Academic portfolio — pqb0.github.io

Personal website with professional appointments, research writing and public mathematics/software projects.

## Content provenance

- **Education, research appointments, internships, teaching, and academic service:** `Pablo_Santos_Guerrero_Math_PhD_CV.pdf` (current academic CV) and `CV.pdf` (professional CV). Descriptions are conservative summaries of the entries in these documents.
- **Original writing and knowledge map:** existing `pqb0.github.io` website source (`papers/` and `MJournal/`). Original PDFs and mathematical article text are retained by the installer.
- **Leanify:** https://github.com/pqb0/Leanify and its three published verified theorem snapshots. This site displays the historical proof record; it does not run Lean in the browser.
- **SocleCalculator:** https://github.com/pqb0/SocleCalculator. The partition diagram on Projects is an explanatory illustration, not the live implementation of its numerical computations.
- **Polymath Jr.**: https://github.com/pqb0/PolymathJr and the CV research section.
- **Computational Modeling:** https://github.com/pqb0/ComputationalModeling and the PDFs already linked under Research.

## Pages

- `index.html` — academic profile, professional experience and source-backed featured projects.
- `experience.html` — research and professional internships, teaching and leadership, education.
- `papers.html` — mathematics research and existing PDF documents.
- `proj.html` — Leanify proof record viewer, SocleCalculator summary, existing interactive mathematical knowledge map, links to original repositories.
- `MJournal/` — existing notes, labeled introductory articles, and mathematical knowledge graph; original article bodies remain unchanged.

## Development

```sh
python3 -m http.server 8000
```

The live knowledge map and Leanify proof selector are the two interactive project experiences. There is no backend.
