// Sizes same-origin iframes (figure.embed) to their content, and opens the
// collapsible appendix when a link points into it.
(() => {
  function fit(frame) {
    try {
      const doc = frame.contentDocument;
      if (!doc || !doc.body) return;
      const win = doc.defaultView;
      let bottom = 0;
      const walker = doc.createTreeWalker(doc.body, NodeFilter.SHOW_ELEMENT, {
        acceptNode(node) {
          const cs = win.getComputedStyle(node);
          if (cs.position === 'fixed') return NodeFilter.FILTER_REJECT;
          const r = node.getBoundingClientRect();
          if (r.height > 0) bottom = Math.max(bottom, r.bottom + (win.scrollY || 0));
          return (cs.overflowY !== 'visible' || cs.overflowX !== 'visible') && node !== doc.body
            ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
        }
      });
      while (walker.nextNode()) {}
      const h = Math.ceil(bottom) + 16;
      if (bottom > 0 && Math.abs(frame.offsetHeight - h) > 2) frame.style.height = h + 'px';
    } catch (e) { /* cross-origin or not ready */ }
  }
  document.querySelectorAll('figure.embed iframe').forEach(frame => {
    frame.addEventListener('load', () => {
      fit(frame);
      try {
        new ResizeObserver(() => fit(frame)).observe(frame.contentDocument.documentElement);
        frame.contentDocument.addEventListener('click', () => setTimeout(() => fit(frame), 60));
      } catch (e) {}
      setTimeout(() => fit(frame), 400);
      setTimeout(() => fit(frame), 1500);
    });
  });
  addEventListener('resize', () => document.querySelectorAll('figure.embed iframe').forEach(fit));

  function openFromHash() {
    if (!location.hash) return;
    const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    const box = target && target.closest('details');
    if (box && !box.open) { box.open = true; target.scrollIntoView(); }
  }
  addEventListener('hashchange', openFromHash);
  openFromHash();
})();
