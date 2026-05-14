import { Application } from '@splinetool/runtime';

document.addEventListener('DOMContentLoaded', () => {
  setupScrollReveal();
  setupSmoothScroll();
  setupCustomCursor();
  setup3DTiltCards();
  setupMagneticButtons();
  setupNavbarScroll();
  setupSpline();
});

// Advanced Scroll Reveal with staggered delays
const setupScrollReveal = () => {
  const elementsToReveal = [
    '.hero-title', '.hero-subtitle', '.hero-actions', '.hero-visual',
    '.section-header', '.work-card', '.step-card', '.testimonial-card', '.cta-box'
  ];
  
  elementsToReveal.forEach(selector => {
    document.querySelectorAll(selector).forEach(el => {
      if (!el.classList.contains('reveal')) {
        el.classList.add('reveal');
      }
    });
  });

  const serviceCards = document.querySelectorAll('.service-card');
  serviceCards.forEach((card, index) => {
    card.classList.add('reveal');
    card.style.transitionDelay = `${index * 0.15}s`;
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
  });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
};

// Smooth scrolling for navigation
const setupSmoothScroll = () => {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      if (this.getAttribute('href') === '#') return;
      e.preventDefault();
      
      const targetElement = document.querySelector(this.getAttribute('href'));
      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: 'smooth'
        });
      }
    });
  });
};

// Navbar background on scroll
const setupNavbarScroll = () => {
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
};

// Custom Immersive Cursor & Ambient Glow
const setupCustomCursor = () => {
  const cursorDot = document.querySelector('.cursor-dot');
  const cursorOutline = document.querySelector('.cursor-outline');
  const ambientGlow = document.querySelector('.ambient-glow');
  
  if (!cursorDot || !cursorOutline) return;

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let outlineX = mouseX;
  let outlineY = mouseY;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Instant dot
    cursorDot.style.left = `${mouseX}px`;
    cursorDot.style.top = `${mouseY}px`;
    
    // Ambient glow tracking
    if(ambientGlow) {
      ambientGlow.style.left = `${mouseX}px`;
      ambientGlow.style.top = `${mouseY}px`;
    }
  });

  // Smooth lag for outline
  const animateOutline = () => {
    let distX = mouseX - outlineX;
    let distY = mouseY - outlineY;
    
    outlineX += distX * 0.15;
    outlineY += distY * 0.15;
    
    cursorOutline.style.left = `${outlineX}px`;
    cursorOutline.style.top = `${outlineY}px`;
    
    requestAnimationFrame(animateOutline);
  };
  animateOutline();

  // Hover states
  const addHoverState = () => {
    const interactables = document.querySelectorAll('a, button, input, .service-card, .work-card, .trigger-auth');
    interactables.forEach(el => {
      el.addEventListener('mouseenter', () => {
        document.body.classList.add('cursor-hover');
      });
      el.addEventListener('mouseleave', () => {
        document.body.classList.remove('cursor-hover');
      });
    });
  };
  addHoverState();
};

// 3D Tilt Effect for Cards
const setup3DTiltCards = () => {
  const cards = document.querySelectorAll('.service-card, .step-card, .work-card, .test-card');
  
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = ((y - centerY) / centerY) * -5;
      const rotateY = ((x - centerX) / centerX) * 5;
      
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });
    
    card.addEventListener('mouseleave', () => {
      card.style.transform = `perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)`;
    });
  });
};

// Magnetic Buttons
const setupMagneticButtons = () => {
  const buttons = document.querySelectorAll('.btn, .nav-cta, .close-modal');
  
  buttons.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      
      btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
    });
    
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = `translate(0px, 0px)`;
    });
  });
};



// Spline 3D Integration Logic
const setupSpline = () => {
  const canvas = document.getElementById('canvas3d');
  
  if (canvas) {
    const spline = new Application(canvas);
    // Custom Spline URL provided by user
    const SCENE_URL = 'https://prod.spline.design/Rnk56ijVC06Z3yR7/scene.splinecode';
    
    spline.load(SCENE_URL).then(() => {
      // Add scroll-driven interaction:
      window.addEventListener('scroll', () => {
        const scrollPercent = window.scrollY / (document.body.scrollHeight - window.innerHeight);
        spline.setVariable('scrollProgress', scrollPercent);
      });
    }).catch((err) => console.warn('Spline scene could not be loaded:', err));
  }
  
  // Aggressive Watermark Removal (DOM-based)
  const removeWatermark = () => {
    document.querySelectorAll('a[href*="spline.design"]').forEach(el => el.remove());
    document.querySelectorAll('div, span, a').forEach(el => {
      if (el.textContent && el.textContent.includes('Built with Spline')) el.remove();
    });
    
    // Pierce shadow DOM for all canvases
    document.querySelectorAll('canvas').forEach(c => {
      if (c.shadowRoot) c.shadowRoot.innerHTML = '';
      if (c.parentElement && c.parentElement.shadowRoot) {
         const logo = c.parentElement.shadowRoot.querySelector('a');
         if (logo) logo.remove();
      }
    });
  };

  removeWatermark();
  const observer = new MutationObserver(removeWatermark);
  observer.observe(document.body, { childList: true, subtree: true });
  setTimeout(removeWatermark, 1000);
  setTimeout(removeWatermark, 3000);
};
