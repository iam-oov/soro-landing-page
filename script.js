// Efectos visuales esenciales
class VisualEffects {
  constructor() {
    this.init();
  }

  init() {
    this.setupParallaxEffect();
    this.setupButtonEffects();
    this.setupScrollEffects();
  }

  setupParallaxEffect() {
    // Efecto parallax solo en landing page
    window.addEventListener('scroll', () => {
      const hero = document.querySelector('.hero');
      if (hero) {
        const scrolled = window.pageYOffset;
        hero.style.transform = `translateY(${scrolled * 0.2}px)`;
      }
    });
  }

  setupButtonEffects() {
    // Efecto ripple en botones
    document.querySelectorAll('.btn').forEach((button) => {
      button.addEventListener('mouseenter', (e) => {
        this.createRippleEffect(e);
      });
    });
  }

  createRippleEffect(e) {
    const button = e.currentTarget;
    const ripple = document.createElement('span');
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    ripple.style.cssText = `
      position: absolute;
      width: ${size}px;
      height: ${size}px;
      left: ${x}px;
      top: ${y}px;
      background: rgba(255, 255, 255, 0.1);
      border-radius: 50%;
      transform: scale(0);
      animation: ripple 0.6s ease-out;
      pointer-events: none;
    `;

    // Agregar keyframes si no existen
    if (!document.querySelector('#ripple-styles')) {
      const style = document.createElement('style');
      style.id = 'ripple-styles';
      style.textContent = `
        @keyframes ripple {
          to {
            transform: scale(4);
            opacity: 0;
          }
        }
      `;
      document.head.appendChild(style);
    }

    button.style.position = 'relative';
    button.style.overflow = 'hidden';
    button.appendChild(ripple);

    setTimeout(() => ripple.remove(), 600);
  }

  setupScrollEffects() {
    // Animaciones de scroll para secciones de contenido
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeIn 0.8s ease-out forwards';
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    document.querySelectorAll('.content-section').forEach((section) => {
      observer.observe(section);
    });
  }
}

// Navegación con atajos de teclado
function setupKeyboardNavigation() {
  document.addEventListener('keydown', (e) => {
    // Atajos de teclado para navegación rápida
    if (e.ctrlKey || e.metaKey) {
      switch (e.key) {
        case 'h':
          e.preventDefault();
          window.location.href = 'index.html';
          break;
        case '1':
          e.preventDefault();
          window.location.href = 'codigo-de-conducta.html';
          break;
        case '2':
          e.preventDefault();
          window.location.href = 'politica-de-privacidad.html';
          break;
      }
    }

    // Escape para volver al inicio
    if (
      e.key === 'Escape' &&
      !window.location.pathname.includes('index.html')
    ) {
      window.location.href = 'index.html';
    }
  });
}

// Inicialización
document.addEventListener('DOMContentLoaded', () => {
  new VisualEffects();
  setupKeyboardNavigation();
});
