# pqb0.github.io — content-enriched redesign

Static HTML/CSS/JS. Launch with `python3 -m http.server 8000` from this folder. No build required.

## New content
- Updated homepage biography from publicly visible LinkedIn posts/profile and the previously uploaded website.
- Preserved original `MJournal/Analysis/setTheory.html` and `sequences.html` without rewriting their mathematical claims.
- Added seven introductory articles, clearly labeled as editorially prepared content.
- Searchable journal index with clear provenance groups.
- Existing mathematical attractor controls, projects and paper links retained.

## Before deployment
Copy the original `papers/` PDF directory to this root. It was not part of the uploaded files. Verify the biography wording, mathematical exposition and existing notes before publishing. Existing source notes have not undergone mathematical peer review.

Public profile: https://www.linkedin.com/in/pablo-santos-guerrero-296a04311/


## Stable connected knowledge graph (update)
The original single connected mathematical graph is restored. Layout coordinates in `MJournal/graph-layout.json` were computed offline using NetworkX spring layout (800 iterations, fixed random seed). This avoids the original continuous repulsion and rectangular boundary clipping. The browser only draws the stable layout; drag, zoom, pan, search and filtering remain available. The layout is self-contained and does not depend on an external CDN. To change nodes or edges in `MJournal/graph-data.json`, recompute `graph-layout.json` rather than relying on live browser physics.


### Knowledge graph UI refinements
- Node details render LaTeX through MathJax 3 (CDN access required).
- The Knowledge Map entry banner on the Mathematics Journal has been visually emphasized.
- Precomputed graph coordinates and graph data are unchanged.


## Knowledge Map fixes
- The journal page features a prominent blue Knowledge Map section.
- The graph page uses MathJax to typeset node descriptions on selection, and displays a graceful source-text fallback when offline.
- The connected graph uses the stable, precomputed positions from `MJournal/graph-layout.json`.
- The Research page intentionally does not display a PDF-folder instruction. Keep the original PDF paths for deployment.
