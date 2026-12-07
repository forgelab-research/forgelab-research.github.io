(() => {
  const toc = document.querySelector('.toc');
  const list = document.querySelector('#outline-links');
  const sections = [...document.querySelectorAll('.prose h2[id], .prose h3[id], .prose details[id] > summary')].filter(el => el.tagName === 'SUMMARY' || !el.closest('details'));
  if (!toc || !list || !sections.length) {
    document.querySelector('.article-layout')?.classList.add('no-outline');
    return;
  }
  const links = sections.map(section => {
    const link = document.createElement('a');
    const id = section.tagName === 'SUMMARY' ? section.parentElement.id : section.id;
    link.href = '#' + encodeURIComponent(id);
    if (section.tagName === 'SUMMARY') link.addEventListener('click', () => { section.parentElement.open = true; });
    link.textContent = section.tagName === 'SUMMARY' ? section.textContent.split(':')[0] : section.textContent;
    if (section.tagName === 'H3') link.classList.add('toc-subheading');
    list.append(link);
    return link;
  });
  toc.hidden = false;
  function update() {
    let current = 0;
    sections.forEach((section, i) => { if (section.getBoundingClientRect().top <= Math.max(145, innerHeight * 0.33)) current = i; });
    if (window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) current = sections.length - 1;
    links.forEach((link, i) => {
      link.classList.toggle('active', i === current);
      if (i === current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  update();
})();
