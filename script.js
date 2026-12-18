/**
 * Meyinam Technologies Pvt Ltd - Main Frontend Script
 * Pure Vanilla JavaScript (no external frameworks)
 */

(function () {
  'use strict';

  const SERVICE_DETAILS = {
    'digital-marketing': {
      badge: 'Service • Digital Marketing',
      title: 'Digital Marketing',
      topic: 'Digital Marketing',
      summary: 'Data-driven marketing campaigns designed to attract qualified leads, strengthen local and national brand visibility, and maximize ROI.',
      points: [
        'Search Engine Optimization (SEO) & Google Business Profile growth',
        'Meta, Instagram & Google Ads performance management',
        'Social media content calendars & audience engagement',
        'Conversion tracking & monthly performance reporting'
      ]
    },
    'ai-video': {
      badge: 'Service • AI Video Creation',
      title: 'AI Video Creation',
      topic: 'AI Video Creation',
      summary: 'High-impact promotional videos, product explainers, and multilingual brand stories produced rapidly using modern AI video pipelines.',
      points: [
        'Product launch & promotional reels for social platforms',
        'AI spokesperson & multilingual Tamil/English voiceovers',
        'Scriptwriting, motion graphics & visual brand alignment',
        'High-resolution exports tailored for YouTube, Instagram & Ads'
      ]
    },
    'branding': {
      badge: 'Service • Branding & Creative Design',
      title: 'Branding & Creative Design',
      topic: 'Branding & Creative Design',
      summary: 'Distinctive visual identities, packaging, and label systems that give your business an unforgettable shelf and digital presence.',
      points: [
        'Complete brand identity systems & visual guidelines',
        'Product packaging, jar & pouch label design',
        'Brochures, pitch decks & corporate marketing collateral',
        'Social media creative kits & campaign templates'
      ]
    },
    'web-dev': {
      badge: 'Service • Web Development',
      title: 'Web Development',
      topic: 'Web Development',
      summary: 'Fast, responsive, SEO-ready corporate websites, landing pages, and e-commerce platforms engineered for performance and conversions.',
      points: [
        'Mobile-first responsive UI/UX design & clean code',
        'E-commerce storefronts with secure payment integrations',
        'Technical SEO, Core Web Vitals & accessibility optimization',
        'Ongoing maintenance, hosting setup & security updates'
      ]
    },
    'app-dev': {
      badge: 'Service • App Development',
      title: 'App Development',
      topic: 'App Development',
      summary: 'Custom mobile and web applications built to digitize daily operations, customer bookings, and business workflows.',
      points: [
        'Cross-platform Android & iOS business applications',
        'Customer portals, booking apps & field-team dashboards',
        'Scalable API architecture & cloud backend integration',
        'User-friendly interfaces designed for non-technical teams'
      ]
    },
    'ai-agents': {
      badge: 'Service • AI Agents & Automation',
      title: 'AI Agents & Automation',
      topic: 'AI Agents & Automation',
      summary: 'Intelligent AI agents and automated business workflows that handle support, lead qualification, scheduling, and repetitive operations 24/7.',
      points: [
        'Custom AI Chatbots for WhatsApp, Web & Customer Support',
        'End-to-end Business Process Automation (CRM, email, invoicing)',
        'Autonomous AI Agent Development for research & operations',
        'Custom AI Solutions tailored to your existing software stack'
      ]
    }
  };

  const PROJECT_DETAILS = {
    'website-dev': {
      badge: 'Portfolio • Website Development',
      title: 'Corporate & Analytics Web Platform',
      topic: 'Web Development',
      summary: 'Designed and developed a high-speed, mobile-responsive corporate web portal with live inquiry routing and executive KPI dashboards.',
      points: [
        'Responsive multi-device layout from 360px mobile to 1920px desktop',
        'SEO-structured pages with fast asset loading',
        'Integrated lead capture workflow & analytics tracking'
      ]
    },
    'branding-label': {
      badge: 'Portfolio • Branding & Label Design',
      title: 'Artisanal Product Packaging & Label Identity',
      topic: 'Branding & Creative Design',
      summary: 'Crafted a cohesive premium label system and retail packaging suite for a growing consumer goods brand.',
      points: [
        'Print-ready dielines and typography hierarchy for multi-size jars',
        'Consistent shelf-appeal color palette and brand storytelling',
        'Digital product mockup assets for online marketplace listings'
      ]
    },
    'ai-video-creation': {
      badge: 'Portfolio • AI Video Creation',
      title: 'AI-Assisted Commercial Video Suite',
      topic: 'AI Video Creation',
      summary: 'Produced engaging short-form product explainers and campaign videos combining studio editing with AI-generated scenes and voiceovers.',
      points: [
        'Multi-aspect exports (16:9 web & 9:16 vertical social reels)',
        'AI voice synthesis and synchronized brand captions',
        'Rapid turnaround for seasonal product launches'
      ]
    },
    'digital-marketing-work': {
      badge: 'Portfolio • Digital Marketing',
      title: 'Omnichannel Growth & Social Media Campaign',
      topic: 'Digital Marketing',
      summary: 'Executed a targeted social and search growth campaign helping a regional business expand customer reach across Tamil Nadu.',
      points: [
        'Creative ad sets tailored for Instagram, Facebook & Google Search',
        'Weekly conversion optimization & audience segmentation',
        'Measurable improvement in qualified inbound leads'
      ]
    },
    'ai-automation-work': {
      badge: 'Portfolio • AI Automation',
      title: 'Intelligent Customer & Workflow Automation',
      topic: 'AI Agents & Automation',
      summary: 'Built an automated AI assistant and workflow pipeline to handle customer FAQs, appointment bookings, and internal task routing.',
      points: [
        '24/7 automated customer inquiry handling and instant triage',
        'Structured CRM data capture with zero manual copy-paste',
        'Significant reduction in repetitive support response times'
      ]
    }
  };

  const LEGAL_CONTENT = {
    privacy: {
      title: 'Privacy Policy',
      html: `
        <p><strong>Effective Date:</strong> January 2026 — Meyinam Technologies Pvt Ltd ("Meyinam", "we", "our") respects your privacy and is committed to protecting personal information shared with us.</p>
        <h3>1. Information We Collect</h3>
        <p>When you contact us, request a consultation, enroll in Training &amp; Academy programs, or join SheConnect, we may collect your name, email address, phone number, and project details that you voluntarily provide.</p>
        <h3>2. How We Use Information</h3>
        <p>We use submitted details strictly to respond to inquiries, deliver requested technology or marketing services, share requested updates, and improve our offerings. We do not sell your personal information to third parties.</p>
        <h3>3. Static Preview Notice</h3>
        <p>This website prototype runs purely in your browser without an active database backend. Any form inputs validated here are not transmitted to external servers unless you explicitly use the email link or connect a backend API.</p>
        <h3>4. Contact for Privacy Requests</h3>
        <p>For questions or data removal requests, email <a href="mailto:info@meyinamtech.com">info@meyinamtech.com</a>.</p>
      `
    },
    terms: {
      title: 'Terms & Conditions',
      html: `
        <p><strong>Meyinam Technologies Pvt Ltd</strong> — By accessing and using this website, you agree to the following terms.</p>
        <h3>1. Services &amp; Proposals</h3>
        <p>All service descriptions, timelines, and training tracks displayed on this website are informational. Specific project deliverables, pricing, and timelines are governed by signed project proposals or service agreements.</p>
        <h3>2. Intellectual Property</h3>
        <p>The Meyinam Technologies name, official logo, custom graphics, and website content remain the intellectual property of Meyinam Technologies Pvt Ltd and may not be reproduced or modified without written permission.</p>
        <h3>3. Limitation of Liability</h3>
        <p>While we strive to keep all information accurate and up to date, Meyinam Technologies Pvt Ltd provides this website on an "as-is" basis.</p>
        <h3>4. Governing Law</h3>
        <p>These terms are governed by the applicable laws of India, with jurisdiction in Tamil Nadu.</p>
      `
    }
  };

  /* ------------------------------------------------------------------------
     DOM Elements
     ------------------------------------------------------------------------ */
  const header = document.getElementById('site-header');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const backToTopBtn = document.getElementById('back-to-top');
  const navLinks = document.querySelectorAll('.nav-link[data-section]');
  const servicesDropdownTrigger = document.querySelector('.nav-link.has-dropdown');
  const servicesDropdownItem = document.querySelector('.nav-dropdown-item');

  /* ------------------------------------------------------------------------
     1. Sticky Header, Scroll Spy & Back-to-Top
     ------------------------------------------------------------------------ */
  function handleScroll() {
    const y = window.scrollY || window.pageYOffset;
    if (header) {
      header.classList.toggle('is-scrolled', y > 16);
    }
    if (backToTopBtn) {
      backToTopBtn.classList.toggle('is-visible', y > 360);
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Active Navigation Tracking via IntersectionObserver
  const observedSections = document.querySelectorAll('main section[id]');
  if ('IntersectionObserver' in window && observedSections.length) {
    const sectionObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');
          navLinks.forEach(function (link) {
            const targetSection = link.getAttribute('data-section');
            const matches =
              targetSection === id ||
              (id === 'programs' && (targetSection === 'training' || targetSection === 'sheconnect'));
            link.classList.toggle('active', matches);
          });
        });
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: 0.01 }
    );
    observedSections.forEach(function (sec) {
      sectionObserver.observe(sec);
    });
  }

  /* ------------------------------------------------------------------------
     2. Mobile Hamburger Navigation & Dropdown Accessibility
     ------------------------------------------------------------------------ */
  function setMobileMenu(open) {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    mobileDrawer.classList.toggle('is-open', open);
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', function () {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setMobileMenu(!isOpen);
    });

    mobileDrawer.querySelectorAll('a, button').forEach(function (el) {
      el.addEventListener('click', function () {
        setMobileMenu(false);
      });
    });
  }

  if (servicesDropdownTrigger && servicesDropdownItem) {
    servicesDropdownTrigger.addEventListener('click', function (e) {
      if (window.innerWidth > 1080) {
        const expanded = servicesDropdownTrigger.getAttribute('aria-expanded') === 'true';
        servicesDropdownTrigger.setAttribute('aria-expanded', String(!expanded));
      }
    });

    servicesDropdownItem.querySelectorAll('[data-service-focus]').forEach(function (item) {
      item.addEventListener('click', function () {
        const key = item.getAttribute('data-service-focus');
        const targetCard = document.querySelector('.service-card[data-service-id="' + key + '"]');
        if (targetCard) {
          setTimeout(function () {
            targetCard.focus({ preventScroll: true });
          }, 350);
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. Smooth Scrolling for Anchor Links (with sticky header offset)
     ------------------------------------------------------------------------ */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const href = anchor.getAttribute('href');
      if (!href || href === '#' || anchor.hasAttribute('data-open-blog')) return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      const headerHeight = header ? header.offsetHeight : 0;
      const top = target.getBoundingClientRect().top + window.pageYOffset - headerHeight - 8;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    });
  });

  /* ------------------------------------------------------------------------
     4. Scroll Reveal Animations
     ------------------------------------------------------------------------ */
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealItems.length) {
    const revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    revealItems.forEach(function (item) {
      revealObserver.observe(item);
    });
  } else {
    revealItems.forEach(function (item) {
      item.classList.add('is-visible');
    });
  }

  /* ------------------------------------------------------------------------
     5. Testimonial Slider (Responsive visible cards + buttons + dots + touch)
     ------------------------------------------------------------------------ */
  const track = document.getElementById('testimonials-track');
  const prevBtn = document.getElementById('testimonial-prev');
  const nextBtn = document.getElementById('testimonial-next');
  const dotsWrap = document.getElementById('testimonial-dots');
  const viewport = document.getElementById('testimonials-viewport');

  if (track && prevBtn && nextBtn && dotsWrap && viewport) {
    const cards = Array.from(track.querySelectorAll('.testimonial-card'));
    let currentIndex = 0;

    function getVisibleCount() {
      if (window.innerWidth <= 640) return 1;
      if (window.innerWidth <= 1080) return 2;
      return 3;
    }

    function getMaxIndex() {
      return Math.max(0, cards.length - getVisibleCount());
    }

    function buildDots() {
      dotsWrap.innerHTML = '';
      const steps = getMaxIndex() + 1;
      for (let i = 0; i < steps; i++) {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'slider-dot' + (i === currentIndex ? ' active' : '');
        dot.setAttribute('aria-label', 'Go to testimonial group ' + (i + 1));
        dot.addEventListener('click', function () {
          currentIndex = i;
          updateSlider();
        });
        dotsWrap.appendChild(dot);
      }
    }

    function updateSlider() {
      const maxIndex = getMaxIndex();
      if (currentIndex > maxIndex) currentIndex = maxIndex;
      if (currentIndex < 0) currentIndex = 0;

      const firstCard = cards[0];
      if (!firstCard) return;
      const gap = parseFloat(getComputedStyle(track).gap) || 18;
      const stepWidth = firstCard.getBoundingClientRect().width + gap;
      track.style.transform = 'translateX(-' + currentIndex * stepWidth + 'px)';

      Array.from(dotsWrap.children).forEach(function (dot, idx) {
        dot.classList.toggle('active', idx === currentIndex);
      });
    }

    prevBtn.addEventListener('click', function () {
      const maxIndex = getMaxIndex();
      currentIndex = currentIndex <= 0 ? maxIndex : currentIndex - 1;
      updateSlider();
    });

    nextBtn.addEventListener('click', function () {
      const maxIndex = getMaxIndex();
      currentIndex = currentIndex >= maxIndex ? 0 : currentIndex + 1;
      updateSlider();
    });

    // Touch swipe support
    let touchStartX = 0;
    viewport.addEventListener(
      'touchstart',
      function (e) {
        touchStartX = e.changedTouches[0].clientX;
      },
      { passive: true }
    );
    viewport.addEventListener(
      'touchend',
      function (e) {
        const diff = touchStartX - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 40) {
          if (diff > 0) nextBtn.click();
          else prevBtn.click();
        }
      },
      { passive: true }
    );

    window.addEventListener('resize', function () {
      buildDots();
      updateSlider();
    });

    buildDots();
    updateSlider();
  }

  /* ------------------------------------------------------------------------
     6. Modals (Contact / Details / Blog / Legal)
     ------------------------------------------------------------------------ */
  let activeModal = null;
  let lastTriggerEl = null;

  function openModal(modalId, triggerEl) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    if (activeModal && activeModal !== modal) {
      closeModal(activeModal.id);
    }
    lastTriggerEl = triggerEl || document.activeElement;
    modal.hidden = false;
    activeModal = modal;
    document.body.style.overflow = 'hidden';

    const focusable = modal.querySelector('button, [href], input, select, textarea');
    if (focusable) focusable.focus();
  }

  function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    modal.hidden = true;
    if (activeModal === modal) activeModal = null;
    document.body.style.overflow = '';
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
  }

  document.querySelectorAll('[data-close-modal]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      closeModal(btn.getAttribute('data-close-modal'));
    });
  });

  document.querySelectorAll('.modal-backdrop').forEach(function (backdrop) {
    backdrop.addEventListener('click', function (e) {
      if (e.target === backdrop) closeModal(backdrop.id);
    });
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (activeModal) closeModal(activeModal.id);
      if (mobileDrawer && mobileDrawer.classList.contains('is-open')) setMobileMenu(false);
    }
  });

  // Contact modal triggers
  const topicSelect = document.getElementById('inq-topic');
  const inquiryStatus = document.getElementById('inquiry-status');

  function openContactWithTopic(topic, triggerEl) {
    if (topicSelect && topic) {
      const optionExists = Array.from(topicSelect.options).some(function (opt) {
        return opt.value === topic;
      });
      if (optionExists) topicSelect.value = topic;
    }
    if (inquiryStatus) {
      inquiryStatus.textContent = '';
      inquiryStatus.className = 'form-status';
    }
    openModal('contact-modal', triggerEl);
  }

  document.querySelectorAll('[data-open-contact]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      openContactWithTopic(btn.getAttribute('data-open-contact'), btn);
    });
  });

  // Service & Project Detail modal
  const detailBadge = document.getElementById('detail-modal-badge');
  const detailTitle = document.getElementById('detail-modal-title');
  const detailBody = document.getElementById('detail-modal-body');
  const detailCta = document.getElementById('detail-modal-cta');
  let currentDetailTopic = 'General Inquiry';

  function showDetailModal(data, triggerEl) {
    if (!data) return;
    detailBadge.textContent = data.badge;
    detailTitle.textContent = data.title;
    currentDetailTopic = data.topic || 'General Inquiry';
    detailBody.innerHTML =
      '<p class="modal-subtitle">' +
      data.summary +
      '</p><ul>' +
      data.points.map(function (pt) { return '<li>' + pt + '</li>'; }).join('') +
      '</ul>';
    openModal('detail-modal', triggerEl);
  }

  document.querySelectorAll('[data-open-service]').forEach(function (trigger) {
    trigger.addEventListener('click', function (e) {
      const id = trigger.getAttribute('data-open-service');
      if (SERVICE_DETAILS[id]) {
        e.preventDefault();
        showDetailModal(SERVICE_DETAILS[id], trigger);
      }
    });
  });

  document.querySelectorAll('.project-card[data-project-id]').forEach(function (card) {
    function openProject() {
      const id = card.getAttribute('data-project-id');
      showDetailModal(PROJECT_DETAILS[id], card);
    }
    card.addEventListener('click', openProject);
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openProject();
      }
    });
  });

  const viewAllProjectsBtn = document.getElementById('view-all-projects-btn');
  if (viewAllProjectsBtn) {
    viewAllProjectsBtn.addEventListener('click', function () {
      showDetailModal(
        {
          badge: 'Portfolio • Complete Showcase',
          title: 'Meyinam Featured Work & Case Studies',
          topic: 'Start a New Project',
          summary: 'Explore our end-to-end delivery across Websites, Product Branding, AI Video Production, Digital Marketing, and AI Business Automation.',
          points: [
            'Website Development — Corporate sites, landing pages & analytics dashboards',
            'Branding & Label Design — Retail packaging, labels & visual brand books',
            'AI Video Creation — Product explainers & high-engagement social reels',
            'Digital Marketing — Search, social & local growth campaigns',
            'AI Automation — Intelligent support bots & automated workflows'
          ]
        },
        viewAllProjectsBtn
      );
    });
  }

  const exploreCoursesBtn = document.getElementById('explore-courses-btn');
  if (exploreCoursesBtn) {
    exploreCoursesBtn.addEventListener('click', function () {
      showDetailModal(
        {
          badge: 'Training & Academy',
          title: 'Hands-On AI & Tech Curriculum',
          topic: 'Training & Academy',
          summary: 'Practical, mentor-led batches designed for students, professionals, and business owners in Tamil Nadu.',
          points: [
            'AI Agent Development — Build autonomous workflows & custom assistants',
            'Generative AI — Prompt engineering, content & productivity pipelines',
            'Python Programming — Core foundations, automation scripts & data skills',
            'Web Development — HTML5, CSS3, JavaScript & real deployment projects',
            'Digital Marketing — SEO, paid campaigns & analytics mastery',
            'AI Tools for Business Owners — Practical daily time-saving toolkits'
          ]
        },
        exploreCoursesBtn
      );
    });
  }

  if (detailCta) {
    detailCta.addEventListener('click', function () {
      closeModal('detail-modal');
      openContactWithTopic(currentDetailTopic, detailCta);
    });
  }

  // Blog modal triggers
  document.querySelectorAll('[data-open-blog="true"]').forEach(function (el) {
    el.addEventListener('click', function (e) {
      e.preventDefault();
      openModal('blog-modal', el);
    });
  });

  // Legal modal triggers
  const legalTitle = document.getElementById('legal-modal-title');
  const legalBody = document.getElementById('legal-modal-body');
  document.querySelectorAll('[data-open-legal]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const key = btn.getAttribute('data-open-legal');
      const doc = LEGAL_CONTENT[key];
      if (!doc) return;
      legalTitle.textContent = doc.title;
      legalBody.innerHTML = doc.html;
      openModal('legal-modal', btn);
    });
  });

  /* ------------------------------------------------------------------------
     7. Form Validation (Honest Backend Integration Notices)
     ------------------------------------------------------------------------ */
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Newsletter Validation
  const newsletterForm = document.getElementById('newsletter-form');
  const newsletterInput = document.getElementById('newsletter-email');
  const newsletterStatus = document.getElementById('newsletter-status');

  if (newsletterForm && newsletterInput && newsletterStatus) {
    newsletterForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const val = newsletterInput.value.trim();
      if (!val || !emailRegex.test(val)) {
        newsletterStatus.textContent = 'Please enter a valid email address.';
        newsletterStatus.className = 'form-status is-error';
        newsletterInput.focus();
        return;
      }

      newsletterStatus.textContent =
        'Email format validated (' + val + '). Backend API integration is required to store subscriptions.';
      newsletterStatus.className = 'form-status is-success';
      newsletterForm.reset();
    });
  }

  // Contact / Inquiry Form Validation + dynamic mailto fallback
  const inquiryForm = document.getElementById('inquiry-form');
  const mailtoFallback = document.getElementById('mailto-fallback');

  if (inquiryForm && inquiryStatus) {
    inquiryForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = document.getElementById('inq-name').value.trim();
      const email = document.getElementById('inq-email').value.trim();
      const phone = document.getElementById('inq-phone').value.trim();
      const topic = document.getElementById('inq-topic').value;
      const message = document.getElementById('inq-message').value.trim();

      if (name.length < 2) {
        inquiryStatus.textContent = 'Please enter your full name (at least 2 characters).';
        inquiryStatus.className = 'form-status is-error';
        document.getElementById('inq-name').focus();
        return;
      }

      if (!emailRegex.test(email)) {
        inquiryStatus.textContent = 'Please enter a valid email address.';
        inquiryStatus.className = 'form-status is-error';
        document.getElementById('inq-email').focus();
        return;
      }

      if (message.length < 10) {
        inquiryStatus.textContent = 'Please add a short description of your project (at least 10 characters).';
        inquiryStatus.className = 'form-status is-error';
        document.getElementById('inq-message').focus();
        return;
      }

      if (mailtoFallback) {
        const subject = encodeURIComponent(topic + ' — ' + name);
        const body = encodeURIComponent(
          'Name: ' + name + '\nEmail: ' + email + '\nPhone: ' + (phone || 'N/A') + '\nTopic: ' + topic + '\n\nDetails:\n' + message
        );
        mailtoFallback.href = 'mailto:info@meyinamtech.com?subject=' + subject + '&body=' + body;
      }

      inquiryStatus.textContent =
        'Inquiry validated! No backend server is connected yet—click "Email Directly" to send via your mail app, or connect a backend endpoint.';
      inquiryStatus.className = 'form-status is-success';
    });
  }

  // Dynamic Footer Year
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
