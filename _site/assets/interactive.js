// Sizes same-origin iframes (figure.embed) to their content, and opens the
// collapsible appendix when a link points into it.
(() => {
  // Size each frame to its visible content: text, shapes, images, and boxes
  // with a border or fill. Empty padding and blank SVG space do not count.
  function fit(frame) {
    try {
      const doc = frame.contentDocument;
      if (!doc || !doc.body) return;
      // The frame is sized to its content, so it should never scroll.
      const narrow = frame.clientWidth <= 600;

      doc.documentElement.style.overflow =
        narrow ? 'auto' : 'hidden';

      doc.body.style.overflow =
        narrow ? 'auto' : 'hidden';
      const win = doc.defaultView;
      const clear = c => c === 'rgba(0, 0, 0, 0)' || c === 'transparent';
      let bottom = 0;
      const walker = doc.createTreeWalker(doc.body, NodeFilter.SHOW_ELEMENT, {
        acceptNode(node) {
          const cs = win.getComputedStyle(node);
          if (cs.position === 'fixed' || cs.display === 'none') return NodeFilter.FILTER_REJECT;
          const r = node.getBoundingClientRect();
          const seen = cs.visibility !== 'hidden' && r.height > 0 && (
            !node.firstElementChild || parseFloat(cs.borderBottomWidth) > 0 ||
            (!clear(cs.backgroundColor) && node !== doc.body && cs.backgroundColor !== 'rgb(255, 255, 255)'));
          const clipped = (cs.overflowY !== 'visible' || cs.overflowX !== 'visible') && node !== doc.body;
          if ((seen || clipped) && r.height > 0 && cs.visibility !== 'hidden') bottom = Math.max(bottom, r.bottom + (win.scrollY || 0));
          return clipped ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
        }
      });
      while (walker.nextNode()) {}
      const h = Math.ceil(bottom) + 14;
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
