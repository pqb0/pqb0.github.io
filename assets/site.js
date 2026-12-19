'use strict';
(() => {
  // Graph embeds share the existing journal graph viewer; this mode only hides
  // the surrounding site furniture, leaving the graph interactivity intact.
  const params = new URLSearchParams(location.search);
  if (params.get('embed') === '1' && location.pathname.includes('/MJournal/graph.html')) {
    document.body.classList.add('embed-mode');
  }
})();
