/* ----------------------------------------------------
   🚀 APP LOGIC & ANIMATION CONTROLLER
   ---------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {
  initParticles();
  initScrollObservers();
  initProjectFilters();
  initProjectDrawer();
});

/* ----------------------------------------------------
   🌌 LIGHTWEIGHT HERO PARTICLES ENGINE
   ---------------------------------------------------- */
function initParticles() {
  const canvas = document.getElementById('hero-particles');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let particlesArray = [];
  let animationFrameId;

  // Resize handler
  function resizeCanvas() {
    canvas.width = canvas.parentElement.offsetWidth;
    canvas.height = canvas.parentElement.offsetHeight;
    initParticleCount();
  }

  class Particle {
    constructor(x, y, directionX, directionY, size, color) {
      this.x = x;
      this.y = y;
      this.directionX = directionX;
      this.directionY = directionY;
      this.size = size;
      this.color = color;
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
      ctx.fillStyle = this.color;
      ctx.shadowBlur = 10;
      ctx.shadowColor = this.color;
      ctx.fill();
      ctx.shadowBlur = 0; // reset
    }

    update() {
      if (this.x > canvas.width || this.x < 0) {
        this.directionX = -this.directionX;
      }
      if (this.y > canvas.height || this.y < 0) {
        this.directionY = -this.directionY;
      }

      this.x += this.directionX;
      this.y += this.directionY;
      this.draw();
    }
  }

  function initParticleCount() {
    particlesArray = [];
    const numberOfParticles = Math.min(Math.floor((canvas.width * canvas.height) / 16000), 45);
    
    // Curated accent glow colors
    const colors = [
      'rgba(102, 252, 241, 0.18)', // Electric Blue
      'rgba(69, 243, 255, 0.15)',  // Neon Aqua
      'rgba(255, 255, 255, 0.08)'  // Translucent Silver
    ];

    for (let i = 0; i < numberOfParticles; i++) {
      const size = Math.random() * 2.5 + 1;
      const x = Math.random() * (canvas.width - size * 2) + size;
      const y = Math.random() * (canvas.height - size * 2) + size;
      const directionX = (Math.random() * 0.4) - 0.2;
      const directionY = (Math.random() * 0.4) - 0.2;
      const color = colors[Math.floor(Math.random() * colors.length)];

      particlesArray.push(new Particle(x, y, directionX, directionY, size, color));
    }
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < particlesArray.length; i++) {
      particlesArray[i].update();
    }

    // Connect particles if they are close
    connectParticles();

    animationFrameId = requestAnimationFrame(animate);
  }

  function connectParticles() {
    const maxDistance = 150;
    for (let a = 0; a < particlesArray.length; a++) {
      for (let b = a; b < particlesArray.length; b++) {
        const dx = particlesArray[a].x - particlesArray[b].x;
        const dy = particlesArray[a].y - particlesArray[b].y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < maxDistance) {
          const opacity = (1 - (distance / maxDistance)) * 0.08;
          ctx.strokeStyle = `rgba(102, 252, 241, ${opacity})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
          ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
          ctx.stroke();
        }
      }
    }
  }

  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();
  animate();
}

/* ----------------------------------------------------
   ⚙️ SCROLL CONTROLLER & VIEWPORT REVEALERS
   ---------------------------------------------------- */
function initScrollObservers() {
  const header = document.getElementById('header');
  
  // Shrink header on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Reveal elements in viewport (Intersection Observer)
  const revealElements = document.querySelectorAll('.scroll-reveal');
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        
        // Trigger gauge animations if it's a skill card
        if (entry.target.classList.contains('skills-card')) {
          animateSkillGauge(entry.target);
        }
        
        observer.unobserve(entry.target); // Trigger only once
      }
    });
  }, {
    threshold: 0.15
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // Active section links tracker
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let currentSectionId = '';
    const scrollPos = window.scrollY + 100;

    sections.forEach(section => {
      if (scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });

    if (currentSectionId) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSectionId}`) {
          link.classList.add('active');
        }
      });
    }
  });
}

function animateSkillGauge(card) {
  const gauge = card.querySelector('.skill-gauge');
  if (!gauge) return;

  const fillCircle = gauge.querySelector('.gauge-fill');
  const targetPercent = parseInt(gauge.getAttribute('data-percentage'), 10);
  
  if (fillCircle && targetPercent) {
    const radius = 40;
    const circumference = 2 * Math.PI * radius; // 251.2
    const offset = circumference - (targetPercent / 100) * circumference;
    
    // Apply stroke dash-offset after a short delay for entry drama
    setTimeout(() => {
      fillCircle.style.strokeDashoffset = offset;
    }, 150);
  }
}

/* ----------------------------------------------------
   📂 DYNAMIC PROJECT SHOWCASE GRID FILTER
   ---------------------------------------------------- */
function initProjectFilters() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle button active status
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const targetCategory = btn.getAttribute('data-category');

      projectCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');

        if (targetCategory === 'all' || cardCategory === targetCategory) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'scale(1) translateY(0)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.95) translateY(10px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300); // match CSS transitions
        }
      });
    });
  });
}

/* ----------------------------------------------------
   🚪 APP-STYLE DYNAMIC DETAIL SIDE-DRAWER DATA
   ---------------------------------------------------- */
const projectDatabase = {
  'noir-essence': {
    name: 'Noir Essence',
    tagline: 'High-Converting Luxury Fragrance Storefront',
    category: 'E-Commerce Showcase',
    techStack: 'React, Vite, Zustand, LocalStorage, CSS Variables, API integrations',
    achievement: '100% Core Web Vitals rating with edge hosting optimization.',
    img: 'assets/hero_perfume.png',
    overview: 'Noir Essence represents a bleeding-edge e-commerce storefront tailored for ultra-premium men\'s fragrances. Decoupled from traditional heavyweight e-commerce platforms, it uses a lightweight React rendering path optimized for visual speed and satisfying micro-interactions. The cart architecture guarantees absolute persistence, handling local storage states and edge limits gracefully.',
    challenge: 'E-commerce users drop off immediately with sluggish response times or complex navigation. In addition, integration of regional systems (Kaspi Pay API & Halyk Bank) requires specific, rigid XML/JSON webhook validations and clean mobile viewport styling.',
    technicalDetails: `*   **Persistent Cart (Zustand + localSync):** Cart logic decoupled from React lifecycle hooks, yielding zero state lag and immediate cart drawer updates on mobile.
*   **Kaspi Pay & Halyk Bank UI integration:** Custom payment forms incorporating localized bank schemas and trust signals (Kaspi Pay red branding badge & Halyk secure connection parameters).
*   **Thumb-Zone Optimization:** Built with mobile-first layouts placing the cart drawer triggering nodes and checkout CTAs within easy thumb reach (bottom 40% of the screen).`,
    codeSnippet: `// Custom Zustand persistent cart logic block
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useCartStore = create()(
  persist(
    (set, get) => ({
      items: [],
      addToCart: (product, qty) => set((state) => {
        const existing = state.items.find(i => i.id === product.id);
        if (existing) {
          return {
            items: state.items.map(i => 
              i.id === product.id ? { ...i, quantity: i.quantity + qty } : i
            )
          };
        }
        return { items: [...state.items, { ...product, quantity: qty }] };
      }),
      clearCart: () => set({ items: [] }),
    }),
    { name: 'noir-essence-cart-storage' }
  )
);`,
    codeTitle: 'src/store/useCartStore.js'
  },
  'althair': {
    name: 'Althaïr Perfume Landing',
    tagline: 'Premium Luxury Storytelling Experience',
    category: 'Creative Frontend / UI',
    techStack: 'Vanilla HTML5, CSS Custom Properties, ES6 Javascript, Google Typography',
    achievement: 'Award-standard layout animations featuring complex note interactive diagnostics.',
    img: 'assets/althair_bottle.png',
    overview: 'A premium, artistic scrollytelling showcase designed for the luxury fragrance *Parfums de Marly - Althaïr*. Built completely from scratch without external layout frameworks to secure 100% rendering control, fluid typographic scales, and sub-100ms loading budgets.',
    challenge: 'Highlighting complex product attributes (e.g. scent composition) visually in a way that feels organic, responsive, and tactile, while avoiding bloated asset payloads.',
    technicalDetails: `*   **Interactive Scent Notes Diagram:** Built an interactive radial structure mapping Scent Notes (Head, Heart, Base) using CSS coordinate translations and JS mouse tracking.
*   **Aesthetic Typography:** Pairing historical luxury serif *Cinzel* headings with modern high-legibility *Montserrat* body text.
*   **Animated Price Cards:** Custom CSS keyframe-revealed product grids showing size variants and satisfying click active parameters.`,
    codeSnippet: `/* Interactive Scent Notes Coord Styling */
.note-node {
  position: absolute;
  transform: translate(-50%, -50%);
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  padding: 10px 18px;
  border-radius: var(--border-radius-full);
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}
.note-node:hover {
  border-color: var(--accent-primary);
  box-shadow: 0 0 15px var(--accent-glow);
  transform: translate(-50%, -55%) scale(1.05);
}`,
    codeTitle: 'style.css (Notes Diagram Node)'
  },
  'psychologist': {
    name: 'Psychologist Portfolio',
    tagline: 'Warm Trust-Building Booking & Profile Landing',
    category: 'Creative Frontend / UI',
    techStack: 'Vanilla HTML5, CSS Grid & Flexbox, Calming HSL Palettes, JavaScript Widgets',
    achievement: 'Fully compliant WCAG AA accessible layouts with smooth fluid booking states.',
    img: 'assets/psychologist.png',
    overview: 'A bespoke psychologist landing page designed specifically around trust, security, and calming aesthetics. Utilizes natural warm shades and rich typography pairings (Playfair Display & Inter) to establish instant connection and professional reliability.',
    challenge: 'Balancing a highly aesthetic, calming visual structure with clean accessibility standards (keyboard traversal, contrast thresholds) and an intuitive form-based booking layout.',
    technicalDetails: `*   **Calming HSL Color Palette:** Standardizing variables around warm neutral sands, dark slate, and soft forest greens with accessible contrast math.
*   **Responsive Bento Grid Grid:** Bento-style modular layouts organizing expert services, client guidelines, and reviews densely without feeling cluttered.
*   **Accessibility Compliant Booking Form:** Accessible forms utilizing explicit ARIA labels and satisfying keyboard focus states.`,
    codeSnippet: `// Accessible scheduling calendar active toggle
function selectTimeslot(timeButton) {
  const selected = document.querySelector('.timeslot.selected');
  if (selected) {
    selected.classList.remove('selected');
    selected.setAttribute('aria-selected', 'false');
  }
  timeButton.classList.add('selected');
  timeButton.setAttribute('aria-selected', 'true');
  timeInput.value = timeButton.dataset.time;
}`,
    codeTitle: 'js/booking-widget.js'
  },
  'apple-store': {
    name: 'Apple E-Commerce Store',
    tagline: 'Immersive Product Storytelling Layout',
    category: 'E-Commerce / Vanilla JS',
    techStack: 'Vanilla HTML5, CSS Grid, Custom properties, ES6 Scroll Observers',
    achievement: 'Highly polished scroll-triggered details simulating 3D-like zoom effects.',
    img: 'assets/apple_store_preview.png',
    overview: 'An interactive product landing experience inspired by the storytelling metrics of Apple Store showcases. Features pure vanilla code executing smooth viewport transitions, scroll animations, and interactive grid drawers.',
    challenge: 'Executing heavy image transitions and scaling parameters cleanly on scroll without provoking layout shifts or dropped frames on mobile viewports.',
    technicalDetails: `*   **Scroll-Driven Feature Zoom:** Tracking scroll percentage within viewport frames and applying CSS transform functions ('scale()' and 'translate3d()') directly to render instant responses.
*   **Performance Optimization:** Zero reliance on bulky framework loops, keeping scroll callbacks bound with lightweight 'requestAnimationFrame' hooks.
*   **Mega Navigation:** Double-tier multi-column menus detailing device accessories dynamically.`,
    codeSnippet: `// Lightweight Scroll Scale Controller
window.addEventListener('scroll', () => {
  const zoomElement = document.querySelector('.hero-device-view');
  if (!zoomElement) return;
  
  const viewportHeight = window.innerHeight;
  const elementTop = zoomElement.getBoundingClientRect().top;
  const progress = Math.max(0, Math.min(1, 1 - (elementTop / viewportHeight)));
  
  zoomElement.style.transform = \`scale(\${1 + progress * 0.25}) translate3d(0, 0, 0)\`;
  zoomElement.style.opacity = 1 - Math.max(0, (progress - 0.8) * 5);
});`,
    codeTitle: 'apple-store/app.js (Scroll Scale Hook)'
  },
  'go-course': {
    name: 'Go Course Landing',
    tagline: 'Sales-Optimized Bento SaaS Portal',
    category: 'Creative Frontend / React',
    techStack: 'React, Vite, CSS Grid, Bento grid visual layouts, FAQ Accordions',
    achievement: 'Conversion-optimized modular structures with objection-handling FAQ integration.',
    img: 'assets/go_course_preview.png',
    overview: 'A sales-optimized, bento-grid inspired course entry dashboard for a professional Go Programming curriculum. Geared for high conversions with strategic layouts, real student testimonials, FAQs, and a sticky add-to-cart layout.',
    challenge: 'Presenting highly technical capabilities and course outlines in a clean, modern, non-repetitive UI that guides prospects seamlessly toward checkout.',
    technicalDetails: `*   **Bento Grid Course Core:** Displaying complex syllabus modules, instructor credentials, and class resources in highly engaging, responsive Bento blocks.
*   **Objection-Handling Section:** Clean interactive FAQs resolving queries with smooth, fluid JS accordion actions.
*   **Conversion Optimization:** Direct checkout CTA triggers anchored directly in prominent above-the-fold modules.`,
    codeSnippet: `// Bento Grid Component Structure
export function SyllabusGrid() {
  return (
    <div className="bento-syllabus-grid">
      <div className="syllabus-card card-tall">
        <h4>Module 1: Concurrency</h4>
        <p>Master channels, select statements, goroutines and mutexes in action.</p>
      </div>
      <div className="syllabus-card card-wide">
        <h4>Module 2: REST APIs</h4>
        <p>Build enterprise standard services with routing and auth.</p>
      </div>
    </div>
  );
}`,
    codeTitle: 'src/components/SyllabusGrid.jsx'
  }
};

function initProjectDrawer() {
  const drawerOverlay = document.getElementById('project-drawer');
  const drawerContent = document.getElementById('drawer-content');
  const closeBtn = drawerOverlay.querySelector('.drawer-close');
  const triggerButtons = document.querySelectorAll('.project-modal-trigger');

  function openDrawer(projectId) {
    const data = projectDatabase[projectId];
    if (!data) return;

    drawerOverlay.classList.add('active');
    drawerOverlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden'; // lock scroll

    // Load rich layout dynamically
    let imgBlock = '';
    if (data.img) {
      imgBlock = `
        <div class="drawer-img-wrapper">
          <img src="${data.img}" alt="${data.name}" class="drawer-img">
        </div>
      `;
    } else {
      // Load fallback styling gradient card if no image
      const gradient = projectId === 'apple-store' 
        ? 'radial-gradient(circle at 30% 30%, #444, #111)'
        : 'radial-gradient(circle at 70% 30%, #1e1b4b, #030712)';
      imgBlock = `
        <div class="drawer-img-wrapper" style="background: ${gradient}; display: flex; align-items: center; justify-content: center; height: 200px;">
          <span style="font-size: 4rem;">💻</span>
        </div>
      `;
    }

    drawerContent.innerHTML = `
      <span class="drawer-meta-tag">${data.category}</span>
      <h2 class="drawer-title">${data.name}</h2>
      
      ${imgBlock}

      <div class="drawer-overview">
        <h3 class="drawer-section-title">Overview</h3>
        <p>${data.overview}</p>
      </div>

      <div class="drawer-bento-stats">
        <div class="stat-box">
          <div class="stat-label">Primary Stack</div>
          <div class="stat-value">${data.techStack.split(',')[0]}</div>
        </div>
        <div class="stat-box">
          <div class="stat-label">Key Metric</div>
          <div class="stat-value">${data.achievement.split(' ')[0]} ${data.achievement.split(' ')[1]}</div>
        </div>
      </div>

      <div class="drawer-overview">
        <h3 class="drawer-section-title">The Challenge</h3>
        <p>${data.challenge}</p>
      </div>

      <div class="drawer-overview">
        <h3 class="drawer-section-title">Technical Highlights</h3>
        <p style="font-size: 0.95rem; color: var(--text-secondary); line-height: 1.6; margin-bottom: 24px;">
          ${data.technicalDetails.replace(/\n/g, '<br>')}
        </p>
      </div>

      <div class="drawer-code-title">
        <span>${data.codeTitle}</span>
        <span style="color: var(--accent-primary);">JavaScript / CSS</span>
      </div>
      <pre class="drawer-code-block"><code>${escapeHTML(data.codeSnippet)}</code></pre>

      <div class="drawer-actions" style="display: flex; gap: 16px; margin-top: 32px;">
        <button class="btn btn-outline close-drawer-action" style="flex: 1;">Back to Projects</button>
        <a href="projects/${projectId}/index.html" target="_blank" class="btn btn-primary" style="flex: 1; text-decoration: none;">Launch Live Demo ↗</a>
      </div>
    `;

    // Attach internal close buttons in dynamic HTML
    drawerContent.querySelector('.close-drawer-action').addEventListener('click', closeDrawer);
  }

  function closeDrawer() {
    drawerOverlay.classList.remove('active');
    drawerOverlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = ''; // unlock scroll
  }

  // Trigger click handlers
  triggerButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const projectId = btn.getAttribute('data-project');
      openDrawer(projectId);
    });
  });

  // Close bindings
  closeBtn.addEventListener('click', closeDrawer);
  drawerOverlay.addEventListener('click', (e) => {
    if (e.target === drawerOverlay) closeDrawer();
  });

  // Keyboard support (Escape closes modal)
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawerOverlay.classList.contains('active')) {
      closeDrawer();
    }
  });
}

// Utility function to escape XML/HTML snippets
function escapeHTML(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
