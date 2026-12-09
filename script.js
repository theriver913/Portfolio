// Smooth, lightweight interactions. Replace placeholders when the film assets arrive.
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', event => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) { event.preventDefault(); target.scrollIntoView({behavior:'smooth'}); }
  });
});