document.addEventListener('DOMContentLoaded', () => {
  const content = document.querySelector('.content');
  if (!content) return;

  // Wrap each <h2> and everything after it in:
  // .reveal-section (stays put, observed) > .reveal-inner (slides)
  const headings = content.querySelectorAll(':scope > h2');
  headings.forEach(h2 => {
    const wrapper = document.createElement('div');
    wrapper.className = 'reveal-section';
    const inner = document.createElement('div');
    inner.className = 'reveal-inner';
    wrapper.appendChild(inner);
    h2.before(wrapper);

    let node = h2;
    while (node && !(node !== h2 && node.tagName === 'H2')) {
      const next = node.nextElementSibling;
      inner.appendChild(node);
      node = next;
    }
  });

  const sections = content.querySelectorAll('.reveal-section');

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return; // no js-reveal class, so everything stays visible
  }

  document.documentElement.classList.add('js-reveal');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      } else if (entry.boundingClientRect.top > 0) {
        // left through the bottom (scrolling up): slide away
        entry.target.classList.remove('is-visible');
      }
    });
  }, {
    threshold: 0,
    rootMargin: '0px 0px -15% 0px'
  });

  sections.forEach(s => observer.observe(s));
});
