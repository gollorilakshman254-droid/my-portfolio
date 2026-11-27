// Mobile navigation menu
const menuBtn = document.getElementById('menuBtn');
const navbar = document.getElementById('navbar');
menuBtn.addEventListener('click', () => {
  const open = navbar.classList.toggle('active');
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.textContent = open ? '✕' : '☰';
});
document.querySelectorAll('.navbar a').forEach(link => link.addEventListener('click', () => {
  navbar.classList.remove('active');
  menuBtn.setAttribute('aria-expanded', 'false');
  menuBtn.textContent = '☰';
}));

// Reveal sections as they enter the screen
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(item => observer.observe(item));

// Simple rotating role text
const typing = document.getElementById('typing');
const roles = ['Frontend Developer', 'Web Developer', 'Creative Learner'];
let roleIndex = 0;
let charIndex = roles[0].length;
let deleting = true;
function typeRole() {
  const current = roles[roleIndex];
  if (deleting) {
    charIndex--;
    typing.textContent = current.slice(0, charIndex);
    if (charIndex <= 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  } else {
    const next = roles[roleIndex];
    charIndex++;
    typing.textContent = next.slice(0, charIndex);
    if (charIndex >= next.length) deleting = true;
  }
  setTimeout(typeRole, deleting ? 65 : 105);
}
setTimeout(typeRole, 1800);

// Contact form opens a pre-filled email draft; replace with your real email.
document.getElementById('contactForm').addEventListener('submit', event => {
  event.preventDefault();
  const name = document.getElementById('visitorName').value.trim();
  const email = document.getElementById('visitorEmail').value.trim();
  const message = document.getElementById('visitorMessage').value.trim();
  if (!name || !email || !message) return;
  const recipient = 'your-email@example.com'; // TODO: replace with your email address
  const subject = encodeURIComponent('Portfolio message from ' + name);
  const body = encodeURIComponent('Name: ' + name + '\nEmail: ' + email + '\n\n' + message);
  window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
});

document.getElementById('year').textContent = new Date().getFullYear();
