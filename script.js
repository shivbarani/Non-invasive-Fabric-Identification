// Nav scroll
const nav = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
});

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    const t = document.querySelector(a.getAttribute('href'));
    if (t) t.scrollIntoView({ behavior: 'smooth' });
  });
});

// Reveal on scroll
const obs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('vis'); });
}, { threshold: 0.1 });
document.querySelectorAll('.rv').forEach(el => obs.observe(el));

// Spectrum chart
const fibres = {
  cotton:    { v: [72,74,75,76,78,80,82,85,88,86,84,80,75,72,70,68,65,62], c: '#34d399' },
  polyester: { v: [85,86,88,90,92,91,89,87,84,86,88,90,88,85,82,80,78,75], c: '#38bdf8' },
  wool:      { v: [60,62,63,65,66,67,68,70,72,70,68,65,62,60,58,56,54,52], c: '#a78bfa' }
};

function draw(f) {
  const el = document.getElementById('chart');
  if (!el) return;
  const d = fibres[f], mx = Math.max(...d.v);
  el.innerHTML = '';
  d.v.forEach((val, i) => {
    const b = document.createElement('div');
    b.className = 'bar';
    b.style.height = (val / mx * 100) + '%';
    b.style.background = `linear-gradient(to top, ${d.c}dd, ${d.c}33)`;
    b.style.border = `1px solid ${d.c}22`;
    b.style.transitionDelay = (i * 0.03) + 's';
    el.appendChild(b);
  });
}

document.querySelectorAll('.tab').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(b => b.classList.remove('on'));
    btn.classList.add('on');
    draw(btn.dataset.f);
  });
});
draw('cotton');

// Mobile menu
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.querySelector('.nav-links');
if (menuBtn) {
  menuBtn.addEventListener('click', () => {
    const open = navLinks.style.display === 'flex';
    navLinks.style.display = open ? 'none' : 'flex';
    navLinks.style.flexDirection = 'column';
    navLinks.style.position = 'absolute';
    navLinks.style.top = '70px';
    navLinks.style.left = '0';
    navLinks.style.right = '0';
    navLinks.style.background = 'var(--bg)';
    navLinks.style.padding = '20px';
    navLinks.style.borderBottom = '1px solid var(--border)';
  });
}

// Enquiry form
function handleEnquiry(e) {
  e.preventDefault();
  const btn = document.getElementById('enquirySubmitBtn');
  const form = document.getElementById('enquiryForm');
  btn.textContent = 'Sent ✓';
  btn.classList.add('sent');
  setTimeout(() => {
    btn.textContent = 'Send Enquiry →';
    btn.classList.remove('sent');
    form.reset();
  }, 3000);
  return false;
}
