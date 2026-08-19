const nav = document.querySelector('.nav-wrap');
window.addEventListener('scroll', () => {
  nav?.classList.toggle('nav-solid', window.scrollY > 40);
});

const revealTargets = document.querySelectorAll('.feature-card,.step,.reviews-grid blockquote,.offer-card,.location-grid');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.animate([
          { opacity: 0, transform: 'translateY(24px)' },
          { opacity: 1, transform: 'translateY(0)' }
        ], { duration: 620, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'both' });
        io.unobserve(entry.target);
      }
    });
  }, { threshold: .08 });
  revealTargets.forEach(el => io.observe(el));
}
