/* ==========================================================================
   Shweta Keshari — Editorial Portfolio Script
   ========================================================================== */

(() => {
  'use strict';

  const OWNER_EMAIL = 'shwetakeshrwani92@gmail.com';

  // Certificate list matching cards in index.html.
  const CERTIFICATES = [
    {
      issuer: 'NETLINK · LUMENORE AI',
      title: 'Netlink Fundamentals of BI and Analytics',
      image: 'bi%20and%20anayltics.jpg',
      link: 'https://drive.google.com/file/d/12D-bEKPjeX6USSzn6mdwaiOKIob55dUs/view?usp=drivesdk',
    },
    {
      issuer: 'NPTEL · IIT KHARAGPUR',
      title: 'NPTEL Certified in Cloud Computing',
      image: 'cloud%20computing.jpg',
      link: 'https://drive.google.com/file/d/1NWOWSQtYs9T78FPlS7dlWuWZV__iTRDl/view?usp=drivesdk',
    },
    {
      issuer: 'NPTEL · IIT KANPUR',
      title: 'NPTEL Certified in Big Data',
      image: 'big%20data%20computing.jpg',
      link: 'https://drive.google.com/file/d/11fniIyQIi0cvKVbTEQ5mNN8EYOfo_pzj/view?usp=drivesdk',
    },
    {
      issuer: 'DIPLOMA · ADCA (EXCELLENT)',
      title: 'Advance Diploma in Computer Applications',
      image: 'ADCA.jpg',
      link: 'https://drive.google.com/file/d/1DI4fvm1fdGXecuc77u13LX6yaCneiDF1/view?usp=drivesdk',
    },
    {
      issuer: 'IBM SKILLSBUILD · AI',
      title: 'IBM Exploring Artificial Intelligence',
      image: 'exploring%20AI.jpg',
      link: 'https://drive.google.com/file/d/1OhVlOZZaeCCjoSksX_6j4gQnG9kuCQE5/view?usp=drivesdk',
    },
    {
      issuer: 'KITECH · WORKSHOPS (AI & ML)',
      title: 'Virtual Workshops (AI & ML)',
      image: 'kitech%20workshop.jpg',
      link: 'https://drive.google.com/file/d/1Fvg3Tr5U_bous8yhXqFkdB0tgWihf6_5/view?usp=drivesdk',
    },
    {
      issuer: 'ISTD BHOPAL · HONOUR',
      title: 'Essay Writing Participation',
      image: 'essay%20writing.jpg',
      link: 'https://drive.google.com/file/d/1tqdfQujgaEqj0MXmp7RtSNUhtMKg30Iq/view?usp=drivesdk',
    },
    {
      issuer: 'IES UNIVERSITY · INFORIA 2K25',
      title: 'Coding Competitions',
      image: 'coding.jpg',
      link: 'https://drive.google.com/file/d/1gBjLREU2ibkojIgTUZaD0lcW69fKR0Ee/view?usp=drivesdk',
    },
  ];

  /* ------------------------------------------------------------------------
     1. Preloader
     ------------------------------------------------------------------------ */
  const preloader = document.getElementById('preloader');
  function dismissPreloader() {
    if (!preloader) return;
    setTimeout(() => preloader.classList.add('is-done'), 320);
  }
  if (document.readyState === 'complete') {
    dismissPreloader();
  } else {
    window.addEventListener('load', dismissPreloader);
    setTimeout(dismissPreloader, 1500);
  }

  /* ------------------------------------------------------------------------
     2. Footer Year
     ------------------------------------------------------------------------ */
  const yearNow = document.getElementById('yearNow');
  if (yearNow) {
    yearNow.textContent = new Date().getFullYear();
  }

  /* ------------------------------------------------------------------------
     3. Custom Desktop Cursor Ring
     ------------------------------------------------------------------------ */
  const cursorDot = document.getElementById('cursorDot');
  const cursorRing = document.getElementById('cursorRing');
  const supportsFinePointer =
    window.matchMedia('(pointer: fine)').matches && window.innerWidth > 1024;

  if (cursorDot && cursorRing && supportsFinePointer && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let visible = false;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.style.left = `${mouseX}px`;
      cursorDot.style.top = `${mouseY}px`;
      if (!visible) {
        visible = true;
        cursorDot.style.opacity = '1';
        cursorRing.style.opacity = '1';
      }
    });

    document.addEventListener('mouseleave', () => {
      visible = false;
      cursorDot.style.opacity = '0';
      cursorRing.style.opacity = '0';
    });

    function animateCursor() {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      cursorRing.style.left = `${ringX}px`;
      cursorRing.style.top = `${ringY}px`;
      requestAnimationFrame(animateCursor);
    }
    requestAnimationFrame(animateCursor);

    document.querySelectorAll('a, button, .project-row, .cert-card, .skill-card').forEach((el) => {
      el.addEventListener('mouseenter', () => cursorRing.classList.add('is-hover'));
      el.addEventListener('mouseleave', () => cursorRing.classList.remove('is-hover'));
    });

    document.querySelectorAll('input, textarea').forEach((el) => {
      el.addEventListener('mouseenter', () => cursorRing.classList.add('is-text'));
      el.addEventListener('mouseleave', () => cursorRing.classList.remove('is-text'));
    });
  }

  /* ------------------------------------------------------------------------
     4. Scroll Progress Bar, Header State & Active Nav Scroll Spy
     ------------------------------------------------------------------------ */
  const siteHeader = document.querySelector('.site-header');
  const scrollProgress = document.getElementById('scrollProgress');
  const navLinks = Array.from(document.querySelectorAll('.site-nav .nav-link[href^="#"]'));
  const sections = Array.from(document.querySelectorAll('main > section[id]'));

  function updateScrollUI() {
    const scrollTop = window.scrollY;
    siteHeader?.classList.toggle('is-scrolled', scrollTop > 36);

    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollProgress && docHeight > 0) {
      const pct = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
      scrollProgress.style.width = `${pct}%`;
    }

    let currentId = sections[0]?.id || '';
    const offset = 140;
    for (const sec of sections) {
      if (scrollTop >= sec.offsetTop - offset) {
        currentId = sec.id;
      }
    }

    navLinks.forEach((link) => {
      const target = link.getAttribute('href')?.replace('#', '');
      link.classList.toggle('active', target === currentId);
    });
  }

  window.addEventListener('scroll', updateScrollUI, { passive: true });
  updateScrollUI();

  /* ------------------------------------------------------------------------
     5. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const navToggle = document.getElementById('navToggle');
  const siteNav = document.getElementById('siteNav');

  if (navToggle && siteNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = siteNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    siteNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        siteNav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. Animated Counters
     ------------------------------------------------------------------------ */
  const counterEls = Array.from(document.querySelectorAll('.counter-num'));
  let countersStarted = false;

  function runCounters() {
    if (countersStarted) return;
    countersStarted = true;

    counterEls.forEach((el) => {
      const target = parseFloat(el.getAttribute('data-target') || '0');
      const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
      const suffix = el.getAttribute('data-suffix') || '';
      const steps = 42;
      let step = 0;

      const timer = setInterval(() => {
        step += 1;
        const progress = 1 - Math.pow(1 - step / steps, 3);
        const value = (target * progress).toFixed(decimals);
        el.textContent = `${value}${suffix}`;
        if (step >= steps) {
          clearInterval(timer);
          el.textContent = `${target.toFixed(decimals)}${suffix}`;
        }
      }, 22);
    });
  }

  /* ------------------------------------------------------------------------
     7. One-by-One Scroll Reveal Observer
     ------------------------------------------------------------------------ */
  const revealEls = Array.from(document.querySelectorAll('.reveal'));

  revealEls.forEach((el) => {
    const delay = el.getAttribute('data-delay');
    if (delay) {
      el.style.setProperty('--reveal-delay', `${delay}ms`);
    }
  });

  function revealElement(el) {
    if (el.classList.contains('is-visible')) return;
    el.classList.add('is-visible');
    if (el.classList.contains('hero-counters')) {
      runCounters();
    }
  }

  function revealVisibleInViewport() {
    const vh = window.innerHeight || document.documentElement.clientHeight;
    revealEls.forEach((el) => {
      if (el.classList.contains('is-visible')) return;
      const rect = el.getBoundingClientRect();
      if (rect.top <= vh - 12 && rect.bottom >= 0) {
        revealElement(el);
      }
    });
  }

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            revealElement(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.02,
        rootMargin: '0px 0px -10px 0px',
      }
    );

    revealEls.forEach((el) => observer.observe(el));
    revealVisibleInViewport();
    window.addEventListener('scroll', revealVisibleInViewport, { passive: true });
    window.addEventListener('resize', revealVisibleInViewport, { passive: true });
  } else {
    revealEls.forEach((el) => revealElement(el));
    runCounters();
  }

  /* ------------------------------------------------------------------------
     8. Certificate Category Filtering
     ------------------------------------------------------------------------ */
  const filterBtns = Array.from(document.querySelectorAll('.filter-btn'));
  const certCards = Array.from(document.querySelectorAll('.cert-card'));

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');
      filterBtns.forEach((b) => b.classList.toggle('active', b === btn));

      certCards.forEach((card, idx) => {
        const cat = card.getAttribute('data-category');
        const show = filter === 'all' || cat === filter;
        card.classList.toggle('is-hidden', !show);
        if (show) {
          card.style.setProperty('--reveal-delay', `${(idx % 4) * 50}ms`);
          card.classList.add('is-visible');
        }
      });
    });
  });

  /* ------------------------------------------------------------------------
     9. Modals (Certificate Lightbox & Resume Preview)
     ------------------------------------------------------------------------ */
  const certModal = document.getElementById('certModal');
  const certModalIssuer = document.getElementById('certModalIssuer');
  const certModalTitle = document.getElementById('certModalTitle');
  const certModalImg = document.getElementById('certModalImg');
  const certModalLink = document.getElementById('certModalLink');
  const prevCertBtn = document.getElementById('prevCertBtn');
  const nextCertBtn = document.getElementById('nextCertBtn');

  const resumeModal = document.getElementById('resumeModal');
  const openResumeModalBtn = document.getElementById('openResumeModalBtn');
  const internshipModal = document.getElementById('internshipModal');
  const openInternshipModalBtn = document.getElementById('openInternshipModalBtn');

  let activeCertIndex = 0;

  function renderCertModal(index) {
    activeCertIndex = (index + CERTIFICATES.length) % CERTIFICATES.length;
    const cert = CERTIFICATES[activeCertIndex];
    if (!cert) return;

    certModalIssuer.textContent = cert.issuer;
    certModalTitle.textContent = cert.title;
    certModalImg.src = cert.image;
    certModalImg.alt = `${cert.title} certificate`;
    certModalLink.href = cert.link;
  }

  function openModal(modalEl) {
    if (!modalEl) return;
    modalEl.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeModal(modalEl) {
    if (!modalEl) return;
    modalEl.hidden = true;
    if (certModal?.hidden && resumeModal?.hidden && (!internshipModal || internshipModal.hidden)) {
      document.body.style.overflow = '';
    }
  }

  document.querySelectorAll('[data-cert-index]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const idx = Number(trigger.getAttribute('data-cert-index'));
      renderCertModal(idx);
      openModal(certModal);
    });
  });

  prevCertBtn?.addEventListener('click', () => renderCertModal(activeCertIndex - 1));
  nextCertBtn?.addEventListener('click', () => renderCertModal(activeCertIndex + 1));

  openResumeModalBtn?.addEventListener('click', () => openModal(resumeModal));
  openInternshipModalBtn?.addEventListener('click', () => openModal(internshipModal));

  document.querySelectorAll('[data-close-modal]').forEach((el) => {
    el.addEventListener('click', () => {
      const id = el.getAttribute('data-close-modal');
      closeModal(document.getElementById(id));
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal(certModal);
      closeModal(resumeModal);
      closeModal(internshipModal);
    } else if (!certModal?.hidden && e.key === 'ArrowLeft') {
      renderCertModal(activeCertIndex - 1);
    } else if (!certModal?.hidden && e.key === 'ArrowRight') {
      renderCertModal(activeCertIndex + 1);
    }
  });

  /* ------------------------------------------------------------------------
     10. Copy Email Action
     ------------------------------------------------------------------------ */
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      const text = copyEmailBtn.getAttribute('data-copy') || OWNER_EMAIL;
      try {
        await navigator.clipboard.writeText(text);
        copyEmailBtn.textContent = 'Copied!';
        setTimeout(() => {
          copyEmailBtn.textContent = 'Copy';
        }, 2000);
      } catch {
        copyEmailBtn.textContent = OWNER_EMAIL;
      }
    });
  }

  /* ------------------------------------------------------------------------
     11. Contact Form Submission -> Direct Email Delivery + Mailto Fallback
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById('contactForm');
  const submitBtn = document.getElementById('submitBtn');
  const mailtoFallbackBtn = document.getElementById('mailtoFallbackBtn');
  const formStatus = document.getElementById('formStatus');

  function getFormValues() {
    return {
      name: document.getElementById('senderName')?.value.trim() || '',
      email: document.getElementById('senderEmail')?.value.trim() || '',
      phone: document.getElementById('senderPhone')?.value.trim() || '',
      message: document.getElementById('senderQuery')?.value.trim() || '',
    };
  }

  function validateValues({ name, email, phone, message }) {
    if (!name || !email || !phone || !message) {
      return 'Please fill in your name, email, contact number, and query.';
    }
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailOk) {
      return 'Please enter a valid email address.';
    }
    if (phone.replace(/\D/g, '').length < 7) {
      return 'Please enter a valid contact number.';
    }
    return '';
  }

  function buildMailtoUrl({ name, email, phone, message }) {
    const subject = encodeURIComponent(`Portfolio Query from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nContact Number: ${phone}\n\nQuery:\n${message}`
    );
    return `mailto:${OWNER_EMAIL}?subject=${subject}&body=${body}`;
  }

  function setStatus(type, msg) {
    if (!formStatus) return;
    formStatus.className = `form-status ${type}`;
    formStatus.textContent = msg;
  }

  mailtoFallbackBtn?.addEventListener('click', () => {
    const values = getFormValues();
    const err = validateValues(values);
    if (err) {
      setStatus('error', err);
      return;
    }
    window.location.href = buildMailtoUrl(values);
    setStatus('success', 'Opened your email app with your query prefilled.');
  });

  contactForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const honey = contactForm.querySelector('input[name="_honey"]')?.value;
    if (honey) return;

    const values = getFormValues();
    const err = validateValues(values);
    if (err) {
      setStatus('error', err);
      return;
    }

    if (window.location.protocol === 'file:') {
      window.location.href = buildMailtoUrl(values);
      setStatus(
        'success',
        'Local file mode detected: opened your default email app to send directly to shwetakeshrwani92@gmail.com. When hosted online (GitHub Pages / Netlify / Vercel), this form also submits directly in the background!'
      );
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';
    setStatus('', '');

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${OWNER_EMAIL}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: values.name,
          email: values.email,
          phone: values.phone,
          message: values.message,
          _subject: `New Portfolio Query from ${values.name}`,
          _template: 'table',
        }),
      });

      if (!response.ok) {
        throw new Error('Submission request failed');
      }

      const data = await response.json();
      if (data.success === 'true' || data.success === true) {
        contactForm.reset();
        setStatus(
          'success',
          'Thank you! Your query has been sent to Shweta Keshari (shwetakeshrwani92@gmail.com).'
        );
      } else {
        throw new Error(data.message || 'Could not send message');
      }
    } catch {
      setStatus(
        'error',
        'Direct background mail could not be reached right now. Click "Open in Mail App" to send immediately via your email client.'
      );
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Transmit Message';
    }
  });
})();
