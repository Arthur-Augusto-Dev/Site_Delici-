/* NAVBAR — sombra ao rolar */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

/* FADE-IN — anima seções ao entrar na tela */
const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      fadeObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.fade-in').forEach((el) => fadeObserver.observe(el));

/* SCROLL SUAVE — links internos da navbar */
document.querySelectorAll('.nav-links a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
});

/* CARROSSEL */
function initCarousels() {
  document.querySelectorAll('.gallery__carousel').forEach((carousel) => {
    const slidesWrapper = carousel.querySelector('.gallery__slides');
    const slides        = carousel.querySelectorAll('.gallery__slide');
    const dotsContainer = carousel.querySelector('.gallery__dots');
    const prevBtn       = carousel.querySelector('.gallery__arrow--prev');
    const nextBtn       = carousel.querySelector('.gallery__arrow--next');

    if (slides.length <= 1) return;

    let currentIndex = 0;

    // Cria bolinhas indicadoras
    slides.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.classList.add('gallery__dot');
      dot.setAttribute('aria-label', `Ir para foto ${i + 1}`);
      if (i === 0) dot.classList.add('active');
      dot.addEventListener('click', () => goTo(i));
      dotsContainer.appendChild(dot);
    });

    const dots = dotsContainer.querySelectorAll('.gallery__dot');

    function goTo(index) {
      currentIndex = (index + slides.length) % slides.length;
      slidesWrapper.style.transform = `translateX(-${currentIndex * 100}%)`;
      dots.forEach((d) => d.classList.remove('active'));
      dots[currentIndex].classList.add('active');
    }

    prevBtn.addEventListener('click', () => goTo(currentIndex - 1));
    nextBtn.addEventListener('click', () => goTo(currentIndex + 1));

    // Swipe no mobile
    let touchStartX = 0;
    carousel.addEventListener('touchstart', (e) => { touchStartX = e.touches[0].clientX; }, { passive: true });
    carousel.addEventListener('touchend', (e) => {
      const delta = touchStartX - e.changedTouches[0].clientX;
      if (Math.abs(delta) > 40) goTo(delta > 0 ? currentIndex + 1 : currentIndex - 1);
    }, { passive: true });
  });
}

initCarousels();