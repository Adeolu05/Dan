/* ==========================================================================
   Daniel Peluola - Portfolio Redesign Interactive Features (app.js)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // --- Navigation Scroll Effect ---
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    if (navbar) {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }
  });

  // --- Mobile Navigation Menu ---
  const menuToggle = document.querySelector('.menu-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
    });

    // Close menu when clicking links
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
      });
    });
  }

  // --- Scroll Reveal Effect ---
  const revealElements = document.querySelectorAll('.scroll-reveal');
  const revealOnScroll = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target); // Reveal only once
      }
    });
  }, {
    threshold: 0.08,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(element => {
    revealOnScroll.observe(element);
  });

  // --- Case Studies Tabs System ---
  const projectTabs = document.querySelectorAll('.project-tabs .project-tab');
  const projectDetails = document.querySelectorAll('.project-detail');

  projectTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const targetProjId = `project-${tab.getAttribute('data-project')}`;

      // Remove active states
      projectTabs.forEach(t => t.classList.remove('active'));
      projectDetails.forEach(d => {
        d.classList.remove('active');
      });

      // Add active state to selected
      tab.classList.add('active');
      const activeProj = document.getElementById(targetProjId);
      if (activeProj) {
        activeProj.classList.add('active');
      }
    });
  });

  // --- Gallery Filters System ---
  const filterButtons = document.querySelectorAll('.gallery-filters .filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-card');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle active class on filter buttons
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      galleryItems.forEach(item => {
        if (filterValue === 'all') {
          item.classList.remove('hide');
        } else {
          if (item.classList.contains(filterValue)) {
            item.classList.remove('hide');
          } else {
            item.classList.add('hide');
          }
        }
      });
    });
  });

  // --- Lightbox Modal Gallery Controller with Navigation ---
  const galleryCards = document.querySelectorAll('.gallery-card');
  const lightboxModal = document.getElementById('lightbox-modal');
  const lightboxImage = document.getElementById('lightbox-image');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');

  let activeIndex = -1;
  let visibleCards = [];

  if (lightboxModal && lightboxImage && lightboxCaption) {
    const updateLightbox = () => {
      if (activeIndex >= 0 && activeIndex < visibleCards.length) {
        const card = visibleCards[activeIndex];
        const imageSrc = card.getAttribute('data-src');
        const captionText = card.getAttribute('data-caption');

        lightboxImage.src = imageSrc;
        lightboxCaption.innerText = captionText;
      }
    };

    galleryCards.forEach(card => {
      card.addEventListener('click', () => {
        // Collect currently visible cards (those without .hide class)
        visibleCards = Array.from(galleryCards).filter(c => !c.classList.contains('hide'));
        
        // Find index of clicked card inside the list of visible cards
        activeIndex = visibleCards.indexOf(card);

        updateLightbox();
        lightboxModal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Stop page scrolling
      });
    });

    const closeLightbox = () => {
      lightboxModal.classList.remove('active');
      document.body.style.overflow = ''; // Resume page scrolling
    };

    const showPrevImage = () => {
      if (visibleCards.length === 0) return;
      activeIndex = (activeIndex - 1 + visibleCards.length) % visibleCards.length;
      updateLightbox();
    };

    const showNextImage = () => {
      if (visibleCards.length === 0) return;
      activeIndex = (activeIndex + 1) % visibleCards.length;
      updateLightbox();
    };

    if (lightboxClose) {
      lightboxClose.addEventListener('click', closeLightbox);
    }

    if (lightboxPrev) {
      lightboxPrev.addEventListener('click', (e) => {
        e.stopPropagation();
        showPrevImage();
      });
    }

    if (lightboxNext) {
      lightboxNext.addEventListener('click', (e) => {
        e.stopPropagation();
        showNextImage();
      });
    }

    // Close on clicking backdrop
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) {
        closeLightbox();
      }
    });

    // Keyboard events: Close on Esc, Next on Right, Prev on Left
    window.addEventListener('keydown', (e) => {
      if (lightboxModal.classList.contains('active')) {
        if (e.key === 'Escape') {
          closeLightbox();
        } else if (e.key === 'ArrowRight') {
          showNextImage();
        } else if (e.key === 'ArrowLeft') {
          showPrevImage();
        }
      }
    });
  }

  // --- Interactive Terminal Simulator (Buy Bot & Campaign Logs) ---
  const terminalFeed = document.getElementById('terminal-feed');
  if (terminalFeed) {
    const mockLogs = [
      {
        type: 'growth',
        text: '[X-RAID] Targeting @ByteToken shill tasks. Preparing community templates.'
      },
      {
        type: 'system',
        text: '[INVITATION] Recieved project request: "Be part of what we\'re building."'
      },
      {
        type: 'growth',
        text: '[ZARIX] Content Lead: Authored tokenomics thread. Reach: +250k market cap.'
      },
      {
        type: 'alert-complete',
        text: '🟢 | BYTE PUSH! SOL 8.42 ($601.20) | MCap: $2,023,547 milestone reached! 🚀'
      },
      {
        type: 'system',
        text: '[TIKTOK] Launched short-form scam detection flywheel for $AGNTCBRO. MCap peak: $90k ATH.'
      },
      {
        type: 'growth',
        text: '[COMMUNITY] Tariffwar Telegram set up. Achieved 100 organic members in 2 days.'
      },
      {
        type: 'system',
        text: '[INVITATION] Recieved onboarding package from LinkiSwap Ambassador team.'
      },
      {
        type: 'alert-complete',
        text: '🟢 | ZARIX ALERT! Market Cap pushed above $250k!'
      },
      {
        type: 'growth',
        text: '[PAID ADS] Managed Sol giveaway promo for Lana AI. Engagement: +5,000 views.'
      },
      {
        type: 'system',
        text: '[APPRECIATION] Tariffwar Developer log: "Thanks again for helping the project grow."'
      }
    ];

    function appendTerminalLog(log) {
      const logElement = document.createElement('div');
      
      if (log.type === 'alert-complete') {
        logElement.className = 'telegram-message';
        logElement.innerHTML = `
          <div class="bot-alert">
            <span class="alert-title">${log.text}</span>
            <span class="alert-author">via Community Growth Operator</span>
            <div class="eggplants" style="color: var(--accent-gold);">🏆🏆🏆🏆🏆</div>
            <div class="dex-paid-badge" style="border-color: var(--accent-gold); color: #fffbeb; background: rgba(212, 175, 55, 0.15);">TAGGED METRIC</div>
          </div>
        `;
      } else {
        logElement.className = `terminal-log ${log.type}`;
        logElement.innerText = log.text;
      }
      
      terminalFeed.appendChild(logElement);
      terminalFeed.scrollTop = terminalFeed.scrollHeight;
      
      const currentLogs = terminalFeed.children;
      if (currentLogs.length > 25) {
        terminalFeed.removeChild(currentLogs[2]); // Keep system boot logs, remove old outputs
      }
    }

    let logIndex = 0;
    setInterval(() => {
      const log = mockLogs[logIndex % mockLogs.length];
      appendTerminalLog(log);
      logIndex++;
    }, 4500);
  }

  // --- Contact Form Handling & Custom Terminal Simulation ---
  const contactForm = document.getElementById('portfolio-contact-form');
  const statusMsg = document.getElementById('form-status-msg');

  if (contactForm && statusMsg) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('form-name').value;
      const email = document.getElementById('form-email').value;
      const project = document.getElementById('form-project').value;

      statusMsg.className = 'form-status';
      statusMsg.innerText = '[TRANSMIT] Connecting to secure mail server...';
      statusMsg.style.display = 'block';

      setTimeout(() => {
        statusMsg.innerText = `[TRANSMIT] Packaging message from "${name}" (${email})...`;
      }, 1000);

      setTimeout(() => {
        statusMsg.innerText = `[TRANSMIT] Encrypting contents for Web3 Operator pipeline...`;
      }, 2200);

      setTimeout(() => {
        statusMsg.className = 'form-status success';
        statusMsg.innerText = `🚀 SUCCESS: Handshake confirmed. Project "${project}" queue registered. Daniel will ping you back shortly.`;
        contactForm.reset();
      }, 3500);
    });
  }

  // --- Interactive Canvas Particle Background (Purple/Gold Blockchain Node System) ---
  const canvas = document.getElementById('particle-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let particlesArray = [];
    const maxParticles = 65; 
    
    function setCanvasSize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    setCanvasSize();
    window.addEventListener('resize', setCanvasSize);

    const mouse = {
      x: null,
      y: null,
      radius: 130 
    };

    window.addEventListener('mousemove', (e) => {
      mouse.x = e.x;
      mouse.y = e.y;
    });

    window.addEventListener('mouseout', () => {
      mouse.x = null;
      mouse.y = null;
    });

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 1; 
        this.speedX = Math.random() * 0.3 - 0.15; 
        this.speedY = Math.random() * 0.3 - 0.15;
        this.color = Math.random() > 0.4 ? '#10B981' : '#D4AF37'; // Purple or Gold
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x < 0 || this.x > canvas.width) this.speedX = -this.speedX;
        if (this.y < 0 || this.y > canvas.height) this.speedY = -this.speedY;

        if (mouse.x != null && mouse.y != null) {
          const dx = mouse.x - this.x;
          const dy = mouse.y - this.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance < mouse.radius) {
            const forceDirectionX = dx / distance;
            const forceDirectionY = dy / distance;
            const force = (mouse.radius - distance) / mouse.radius;
            const directionX = forceDirectionX * force * 0.4;
            const directionY = forceDirectionY * force * 0.4;
            
            this.x -= directionX;
            this.y -= directionY;
          }
        }
      }

      draw() {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function init() {
      particlesArray = [];
      for (let i = 0; i < maxParticles; i++) {
        particlesArray.push(new Particle());
      }
    }
    init();

    function connect() {
      const maxDistance = 110;
      for (let a = 0; a < particlesArray.length; a++) {
        for (let b = a; b < particlesArray.length; b++) {
          const dx = particlesArray[a].x - particlesArray[b].x;
          const dy = particlesArray[a].y - particlesArray[b].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < maxDistance) {
            const opacity = 1 - (distance / maxDistance);
            ctx.strokeStyle = `rgba(16, 185, 129, ${opacity * 0.12})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
            ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
            ctx.stroke();
          }
        }
      }
    }

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particlesArray.forEach(particle => {
        particle.update();
        particle.draw();
      });

      connect();
      requestAnimationFrame(animate);
    }
    animate();
  }
});
