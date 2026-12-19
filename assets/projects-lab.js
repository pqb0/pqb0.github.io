'use strict';
(() => {
  const $ = sel => document.querySelector(sel);
  const $$ = sel => [...document.querySelectorAll(sel)];
  const title = $('#proof-title'), spec = $('#proof-spec'), code = $('#proof-source');
  const axioms = $('#proof-axioms'), status = $('#proof-status');
  const copy = $('#copy-proof');
  let examples = [], current = null;

  function selectExample(id) {
    const example = examples.find(x => x.id === id);
    if (!example) return;
    current = example;
    title.textContent = example.title;
    spec.textContent = example.spec;
    code.textContent = example.source + (example.note ? '\n\n-- ' + example.note : '');
    axioms.textContent = 'Axioms: ' + example.axioms.join(', ');
    status.textContent = 'Historically kernel verified';
    $$('.theorem-choice').forEach(button => {
      const active = button.dataset.theorem === id;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
  }
  $$('.theorem-choice').forEach(button => button.addEventListener('click', () => selectExample(button.dataset.theorem)));
  copy?.addEventListener('click', async () => {
    if (!current) return;
    try {
      await navigator.clipboard.writeText(current.source);
      copy.textContent = 'Copied';
      setTimeout(() => { copy.textContent = 'Copy code'; }, 1600);
    } catch { copy.textContent = 'Select text to copy'; }
  });
  // A local, published snapshot means the portfolio works independently of
  // GitHub API rate limits and the deployment state of the main Leanify site.
  fetch('assets/leanify-examples.json').then(r => {
    if (!r.ok) throw new Error('Public theorem snapshot unavailable');
    return r.json();
  }).then(data => {
    if (!Array.isArray(data)) throw Error('Invalid theorem data');
    examples = data;
    selectExample('THM007');
  }).catch(() => {
    code.textContent = 'The theorem snapshot could not be loaded.';
    status.textContent = 'Public example unavailable';
  });

})();
