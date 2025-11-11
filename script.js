// Mostra seções com efeito ao rolar a página
const elementos = document.querySelectorAll('.fade-in');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
});

elementos.forEach(el => observer.observe(el));