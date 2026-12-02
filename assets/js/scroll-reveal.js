document.addEventListener('DOMContentLoaded', () => {
  const content = document.querySelector('.content');
  if (!content) return;

  // Wrap each <h2> and everything after it (until the next <h2>) in a div
  const headings = content.querySelectorAll(':scope > h2');
  headings.forEach(h2 => {
    const wrapper = document.createElement('div');
    wrapper.className = 'reveal-section';
    h2.before(wrapper);

    let node = h2;
    while (node && !(node !== h2 && node.tagName === 'H2')) {
      const next = node.nextElementSibling;
      wrapper.appendChild(node);
      node = next;
    }
  });

  const sections = content.querySelectorAll('.reveal-section');

  // Respect reduced-motion preferences: just show everything
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    sections.forEach(s => s.classList.add('is-visible'));
    return;
  }

  document.documentElement.classList.add('js-reveal');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Entering the viewport (scrolling down): slide in
        entry.target.classList.add('is-visible');
      } else if (entry.boundingClientRect.top > 0) {
        // Left through the bottom (scrolling up): slide away to the right
        entry.target.classList.remove('is-visible');
      }
      // If it left through the top, leave it visible
    });
  }, {
    threshold: 0,
    rootMargin: '0px 0px -15% 0px' // triggers once the section is a bit into view
  });

  sections.forEach(s => observer.observe(s));
});
