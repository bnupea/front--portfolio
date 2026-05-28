/**
 * PARFUMS DE MARLY ALTHAÏR — INTERACTIVE UX ENGINE
 * Pure Vanilla JavaScript for ultra-smooth rendering & micro-interactions
 */

document.addEventListener('DOMContentLoaded', () => {
  
  // 1. Premium Page Loader
  initLoader();
  
  // 2. Global Scroll Header & Viewport Observables
  initScrollObservers();
  
  // 3. Floating Amber/Vanilla Particles Emitter
  initParticleSystem();
  
  // 4. Interactive 3D Parallax Bottle Visual
  initHeroBottleTilt();
  
  // 5. Interactive SVG Notes Pyramid & Profile Dashboard
  initNotesPyramid();
  
  // 6. Ingredients Spotlight Slide Carousel
  initIngredientsCarousel();
  
  // 7. Interactive 3D Pricing Card Tilt & State Toggle
  initPriceCardEngine();
  
  // 8. Interactive Form and Alert Notifications
  initCheckoutAndNewsletter();
});

/* =========================================================================
   1. Luxury Loader Engine
   ========================================================================= */
function initLoader() {
  const loader = document.getElementById('loader');
  const loaderBar = document.getElementById('loaderBar');
  
  if (!loader || !loaderBar) return;
  
  let progress = 0;
  const interval = setInterval(() => {
    // Simulate loading progress
    progress += Math.floor(Math.random() * 15) + 5;
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);
      
      // Delay loader fadeout slightly for luxury experience
      setTimeout(() => {
        loader.classList.add('fade-out');
        document.body.style.overflow = 'visible';
      }, 500);
    }
    loaderBar.style.width = `${progress}%`;
  }, 40);
}

/* =========================================================================
   2. Scroll Observers for Transitions and Headers
   ========================================================================= */
function initScrollObservers() {
  const header = document.querySelector('.glass-header');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section');
  const reveals = document.querySelectorAll('.reveal-left, .reveal-right, .reveal-up');
  
  // 2a. Header scroll sizing
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // 2b. Viewport Intersection Observer for revealing elements on scroll
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        
        // If it contains metric bars, trigger their progress animations
        const progressBars = entry.target.querySelectorAll('.progress-bar');
        progressBars.forEach(bar => {
          const targetWidth = bar.style.width;
          bar.style.width = '0%';
          setTimeout(() => {
            bar.style.width = targetWidth;
          }, 150);
        });
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  reveals.forEach(reveal => revealObserver.observe(reveal));

  // 2c. Navigation Active State Highlighter on Scroll
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (pageYOffset >= (sectionTop - 200)) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
}

/* =========================================================================
   3. Amber Dust / Golden Scent Particles System
   ========================================================================= */
function initParticleSystem() {
  const container = document.getElementById('particlesContainer');
  if (!container) return;

  const particleCount = 22;
  const colors = ['rgba(212, 175, 55, 0.5)', 'rgba(176, 114, 83, 0.4)', 'rgba(250, 248, 245, 0.3)'];

  for (let i = 0; i < particleCount; i++) {
    createParticle(container, colors);
  }
}

function createParticle(container, colors) {
  const particle = document.createElement('div');
  particle.classList.add('particle');
  
  // Random sizing, color, position and speed parameters
  const size = Math.random() * 8 + 3;
  const left = Math.random() * 100;
  const duration = Math.random() * 6 + 6;
  const delay = Math.random() * -12;
  const color = colors[Math.floor(Math.random() * colors.length)];

  particle.style.width = `${size}px`;
  particle.style.height = `${size}px`;
  particle.style.left = `${left}%`;
  particle.style.background = `radial-gradient(circle, ${color} 0%, rgba(0,0,0,0) 70%)`;
  particle.style.animationDuration = `${duration}s`;
  particle.style.animationDelay = `${delay}s`;

  container.appendChild(particle);

  // When animation finishes, recycle particle
  particle.addEventListener('animationiteration', () => {
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.width = `${Math.random() * 8 + 3}px`;
    particle.style.height = `${particle.style.width}`;
  });
}

/* =========================================================================
   4. Hero Bottle Interactive 3D Mouse Parallax
   ========================================================================= */
function initHeroBottleTilt() {
  const wrapper = document.querySelector('.hero-visual-wrapper');
  const bottle = document.getElementById('heroBottle');
  
  if (!wrapper || !bottle) return;

  wrapper.addEventListener('mousemove', (e) => {
    const rect = wrapper.getBoundingClientRect();
    
    // Normalize coordinates: -1 to 1
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    
    // Rotate limits
    const maxRotateX = 15; // deg
    const maxRotateY = 15; // deg
    
    const rotateX = -y * maxRotateX;
    const rotateY = x * maxRotateY;
    
    // Smooth transition tilting of elements inside perspective space
    bottle.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
    
    // Shadow shifting
    const shadow = bottle.querySelector('.bottle-shadow');
    if (shadow) {
      shadow.style.transform = `rotateX(80deg) translateZ(-40px) translateX(${-x * 30}px) translateY(${-y * 15}px)`;
    }
  });

  wrapper.addEventListener('mouseleave', () => {
    // Reset positions
    bottle.style.transform = `rotateX(0deg) rotateY(0deg) translateZ(0)`;
    const shadow = bottle.querySelector('.bottle-shadow');
    if (shadow) {
      shadow.style.transform = `rotateX(80deg) translateZ(-40px) translateX(0) translateY(0)`;
    }
  });
}

/* =========================================================================
   5. Interactive SVG Notes Pyramid Engine
   ========================================================================= */
function initNotesPyramid() {
  const layers = document.querySelectorAll('.pyramid-layer');
  const contents = document.querySelectorAll('.notes-layer-content');
  const glowRing = document.getElementById('pyramidGlowRing');
  
  if (!layers.length) return;

  layers.forEach(layer => {
    layer.addEventListener('click', () => {
      const selectedLayer = layer.getAttribute('data-layer');
      
      // Update active states in SVG
      layers.forEach(l => l.classList.remove('active'));
      layer.classList.add('active');
      
      // Update active dashboard card information
      contents.forEach(c => c.classList.remove('active'));
      const activeContent = document.getElementById(`${selectedLayer}NotesContent`);
      if (activeContent) {
        activeContent.classList.add('active');
      }

      // Animate glow ring alignment based on selected layers
      positionGlowRing(selectedLayer, glowRing);
    });
  });

  // Position ring initially
  positionGlowRing('top', glowRing);
}

function positionGlowRing(layerKey, glowRing) {
  if (!glowRing) return;
  
  // Custom offsets matching SVG layer coordinates
  let top = '25%';
  let scale = '0.35';
  
  if (layerKey === 'heart') {
    top = '48%';
    scale = '0.55';
  } else if (layerKey === 'base') {
    top = '72%';
    scale = '0.85';
  }
  
  glowRing.style.opacity = '1';
  glowRing.style.top = top;
  glowRing.style.transform = `translateX(-50%) scale(${scale})`;
}

/* =========================================================================
   6. Ingredients Spotlight Slide Carousel Engine
   ========================================================================= */
function initIngredientsCarousel() {
  const carousel = document.getElementById('ingredientsCarousel');
  const cards = document.querySelectorAll('.carousel-card');
  const dots = document.querySelectorAll('.dot');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  
  if (!cards.length) return;
  
  let currentIndex = 0;
  let autoPlayTimer;

  function showSlide(index) {
    // Wrap around boundaries
    if (index >= cards.length) index = 0;
    if (index < 0) index = cards.length - 1;
    
    currentIndex = index;
    
    // Reset active elements
    cards.forEach(card => card.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    // Set active
    cards[currentIndex].classList.add('active');
    dots[currentIndex].classList.add('active');
    
    resetAutoPlay();
  }

  // Triggering next/prev
  if (nextBtn) nextBtn.addEventListener('click', () => showSlide(currentIndex + 1));
  if (prevBtn) prevBtn.addEventListener('click', () => showSlide(currentIndex - 1));
  
  // Dots linking
  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      const index = parseInt(dot.getAttribute('data-index'), 10);
      showSlide(index);
    });
  });

  // Autoplay functionality
  function startAutoPlay() {
    autoPlayTimer = setInterval(() => {
      showSlide(currentIndex + 1);
    }, 6000);
  }

  function resetAutoPlay() {
    clearInterval(autoPlayTimer);
    startAutoPlay();
  }

  startAutoPlay();
}

/* =========================================================================
   7. 3D Pricing Card Mouse Tracking & State Toggle
   ========================================================================= */
function initPriceCardEngine() {
  const card = document.getElementById('priceCard3D');
  const volButtons = document.querySelectorAll('.vol-btn');
  const priceDisplay = document.getElementById('priceDisplay');
  const volValue = document.getElementById('volValue');
  
  if (!card) return;

  // 7a. 3D Mouse Tracking Tilt
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Degrees rotation calculation
    const rotateX = -((y / rect.height) - 0.5) * 20; // limits
    const rotateY = ((x / rect.width) - 0.5) * 20;
    
    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    
    // Move reflection overlay dynamic highlight coordinates
    const reflection = card.querySelector('.card-light-reflection');
    if (reflection) {
      const percentageX = (x / rect.width) * 100;
      const percentageY = (y / rect.height) * 100;
      reflection.style.background = `linear-gradient(${115 + (x / 20)}deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0) ${percentageX - 15}%, rgba(255,255,255,0.08) ${percentageX}%, rgba(255,255,255,0) ${percentageX + 15}%, rgba(255,255,255,0) 100%)`;
    }
  });

  card.addEventListener('mouseleave', () => {
    // Reset states
    card.style.transform = `rotateX(0deg) rotateY(0deg)`;
    const reflection = card.querySelector('.card-light-reflection');
    if (reflection) {
      reflection.style.background = `linear-gradient(115deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0) 40%, rgba(255,255,255,0.06) 50%, rgba(255,255,255,0) 60%, rgba(255,255,255,0) 100%)`;
    }
  });

  // 7b. Volume State Selection Selector Handler
  volButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      volButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      const newPrice = btn.getAttribute('data-price');
      const volume = btn.getAttribute('data-volume');
      
      // Update with brief scaling animation
      priceDisplay.style.transform = 'scale(0.85)';
      priceDisplay.style.opacity = '0.5';
      
      setTimeout(() => {
        priceDisplay.textContent = newPrice;
        volValue.textContent = `${volume} ml`;
        priceDisplay.style.transform = 'scale(1)';
        priceDisplay.style.opacity = '1';
      }, 150);
      
      // Select mini-bottle sizes inside card and update
      const miniBottle = card.querySelector('.mini-body');
      if (miniBottle) {
        if (volume === '75') {
          miniBottle.parentElement.style.transform = 'scale(0.85)';
        } else {
          miniBottle.parentElement.style.transform = 'scale(1)';
        }
      }
    });
  });
}

/* =========================================================================
   8. Checkout and Newsletter Forms Logic & Toasts Alerts
   ========================================================================= */
function initCheckoutAndNewsletter() {
  const checkoutBtn = document.getElementById('checkoutBtn');
  const subscribeForm = document.getElementById('subscribeForm');
  const subEmail = document.getElementById('subEmail');
  const formMessage = document.getElementById('formMessage');
  
  const toast = document.getElementById('notificationToast');
  const toastTitle = document.getElementById('toastTitle');
  const toastMsg = document.getElementById('toastMsg');
  const toastIcon = toast ? toast.querySelector('.toast-icon i') : null;

  function showToast(title, message, isSuccess = true) {
    if (!toast) return;
    
    toastTitle.textContent = title;
    toastMsg.textContent = message;
    
    if (isSuccess) {
      toastIcon.className = 'fa-solid fa-circle-check';
      toastIcon.style.color = '#a3e635';
      toast.style.borderColor = 'var(--gold)';
    } else {
      toastIcon.className = 'fa-solid fa-circle-exclamation';
      toastIcon.style.color = '#f87171';
      toast.style.borderColor = '#f87171';
    }
    
    toast.classList.add('show');
    
    setTimeout(() => {
      toast.classList.remove('show');
    }, 4500);
  }

  // 8a. Add to collection action click
  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      // Find selected size
      const activeSize = document.querySelector('.vol-btn.active strong').textContent;
      showToast('Шедевр Выбран', `Аромат Althaïr (${activeSize}) успешно добавлен в вашу личную коллекцию.`);
    });
  }

  // 8b. Newsletter subscription form validation
  if (subscribeForm) {
    subscribeForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const email = subEmail.value.trim();
      
      // Simple Email Regex check
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      
      if (!email) {
        formMessage.textContent = 'Пожалуйста, введите e-mail адрес.';
        formMessage.className = 'form-message error';
        return;
      }
      
      if (!emailRegex.test(email)) {
        formMessage.textContent = 'Введите корректный адрес электронной почты.';
        formMessage.className = 'form-message error';
        return;
      }
      
      // Success subscription mock
      formMessage.textContent = 'Привилегия подтверждена! Закрытое приглашение отправлено на вашу почту.';
      formMessage.className = 'form-message success';
      showToast('Доступ Открыт', 'Вы успешно вступили в королевский ольфакторный клуб.');
      
      subEmail.value = '';
      
      // Clear message after time
      setTimeout(() => {
        formMessage.style.display = 'none';
      }, 7000);
    });
  }
}
