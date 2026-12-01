// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Project filter (cards stay visible if JavaScript is off)
const buttons = document.querySelectorAll('.filter');
const cards = document.querySelectorAll('.card');
buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    const type = btn.dataset.filter;
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
    cards.forEach(c => { c.hidden = !(type === 'all' || c.dataset.type.split(' ').includes(type)); });
  });
});

// Highlight current section in the nav
const links = document.querySelectorAll('nav a');
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      links.forEach(l => l.setAttribute('aria-current', String(l.getAttribute('href') === '#' + e.target.id)));
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });
document.querySelectorAll('main section[id]').forEach(s => io.observe(s));
