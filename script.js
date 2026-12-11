// ==========================================================================
// Landing Page — Dra. Renata Campos Teixeira
// Menu de tópicos mobile, Galeria minimalista unificada, Lightbox e SEO
// ==========================================================================

const GALLERY_ITEMS = [
  {
    src: 'https://i.imgur.com/uzlyBPO.png',
    alt: 'Registro fotográfico da galeria da Dra. Renata Campos Teixeira — imagem 1',
  },
  {
    src: 'https://i.imgur.com/aIsFxjB.png',
    alt: 'Registro fotográfico da galeria da Dra. Renata Campos Teixeira — imagem 2',
  },
  {
    src: 'https://i.imgur.com/ZnRC9Ng.png',
    alt: 'Registro fotográfico da galeria da Dra. Renata Campos Teixeira — imagem 3',
  },
  {
    src: 'https://i.imgur.com/XfrDNoV.png',
    alt: 'Registro fotográfico da galeria da Dra. Renata Campos Teixeira — imagem 4',
  },
  {
    src: 'https://i.imgur.com/MOTu5LL.png',
    alt: 'Registro fotográfico da galeria da Dra. Renata Campos Teixeira — imagem 5',
  },
  {
    src: 'https://i.imgur.com/9G6L2O7.png',
    alt: 'Registro fotográfico da galeria da Dra. Renata Campos Teixeira — imagem 6',
  },
];

// Estado
let currentIndex = 0;
let lastFocusedElement = null;
let touchStartX = 0;

// Elementos do DOM
const galleryGrid = document.getElementById('gallery-grid');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCounter = document.getElementById('lightbox-counter');
const lightboxCloseBtn = document.getElementById('lightbox-close');
const lightboxPrevBtn = document.getElementById('lightbox-prev');
const lightboxNextBtn = document.getElementById('lightbox-next');
const whatsappFab = document.querySelector('.whatsapp-fab');

// Menu de tópicos mobile
const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
const mobileDrawer = document.getElementById('mobile-topic-drawer');
const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

function initMobileMenu() {
  if (!mobileMenuToggle || !mobileDrawer) return;

  mobileMenuToggle.addEventListener('click', () => {
    const isExpanded = mobileMenuToggle.getAttribute('aria-expanded') === 'true';
    mobileMenuToggle.setAttribute('aria-expanded', String(!isExpanded));
    mobileDrawer.hidden = isExpanded;
  });

  mobileNavLinks.forEach((link) => {
    link.addEventListener('click', () => {
      mobileMenuToggle.setAttribute('aria-expanded', 'false');
      mobileDrawer.hidden = true;
    });
  });
}

/**
 * Renderiza todas as fotos juntas em uma grade única, compacta e minimalista
 */
function renderGallery() {
  if (!galleryGrid) return;
  galleryGrid.innerHTML = '';

  const fragment = document.createDocumentFragment();

  GALLERY_ITEMS.forEach((item, index) => {
    const card = document.createElement('div');
    card.className = 'gallery-card';
    card.setAttribute('role', 'listitem');

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'gallery-trigger';
    button.setAttribute(
      'aria-label',
      `Ampliar imagem ${index + 1} de ${GALLERY_ITEMS.length} da galeria`
    );
    button.addEventListener('click', () => openLightbox(index, button));

    const img = document.createElement('img');
    img.src = item.src;
    img.alt = item.alt;
    img.className = 'gallery-img';
    img.loading = 'lazy';
    img.decoding = 'async';
    img.referrerPolicy = 'no-referrer';

    button.appendChild(img);
    card.appendChild(button);
    fragment.appendChild(card);
  });

  galleryGrid.appendChild(fragment);
}

function updateLightboxView() {
  if (!lightboxImg || !lightboxCounter || !GALLERY_ITEMS.length) return;
  const item = GALLERY_ITEMS[currentIndex];
  lightboxImg.src = item.src;
  lightboxImg.alt = item.alt;
  lightboxCounter.textContent = `${currentIndex + 1} / ${GALLERY_ITEMS.length}`;
}

function openLightbox(index, triggerEl) {
  if (!lightbox) return;
  currentIndex = index;
  lastFocusedElement = triggerEl || document.activeElement;

  updateLightboxView();
  lightbox.hidden = false;
  document.body.classList.add('lightbox-open');
  if (whatsappFab instanceof HTMLElement) {
    whatsappFab.style.display = 'none';
  }

  if (lightboxCloseBtn) {
    lightboxCloseBtn.focus();
  }
}

function closeLightbox() {
  if (!lightbox || lightbox.hidden) return;
  lightbox.hidden = true;
  document.body.classList.remove('lightbox-open');
  if (whatsappFab instanceof HTMLElement) {
    whatsappFab.style.display = '';
  }

  if (lightboxImg) {
    lightboxImg.src = '';
  }

  if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
    lastFocusedElement.focus();
  }
}

function showPrevImage() {
  currentIndex = (currentIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
  updateLightboxView();
}

function showNextImage() {
  currentIndex = (currentIndex + 1) % GALLERY_ITEMS.length;
  updateLightboxView();
}

function initLightboxEvents() {
  if (!lightbox) return;

  lightboxCloseBtn?.addEventListener('click', closeLightbox);
  lightboxPrevBtn?.addEventListener('click', showPrevImage);
  lightboxNextBtn?.addEventListener('click', showNextImage);

  lightbox.addEventListener('click', (event) => {
    const target = event.target;
    if (
      target instanceof HTMLElement &&
      (target.hasAttribute('data-lightbox-close') || target.classList.contains('lightbox-stage'))
    ) {
      closeLightbox();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (lightbox.hidden) return;

    if (event.key === 'Escape') {
      closeLightbox();
    } else if (event.key === 'ArrowLeft') {
      showPrevImage();
    } else if (event.key === 'ArrowRight') {
      showNextImage();
    }
  });

  lightbox.addEventListener(
    'touchstart',
    (event) => {
      if (event.changedTouches.length > 0) {
        touchStartX = event.changedTouches[0].screenX;
      }
    },
    { passive: true }
  );

  lightbox.addEventListener(
    'touchend',
    (event) => {
      if (event.changedTouches.length === 0) return;
      const touchEndX = event.changedTouches[0].screenX;
      const diff = touchStartX - touchEndX;
      if (Math.abs(diff) > 45) {
        if (diff > 0) {
          showNextImage();
        } else {
          showPrevImage();
        }
      }
    },
    { passive: true }
  );
}

function initScrollReveal() {
  const revealElements = document.querySelectorAll('[data-reveal]');
  if (!revealElements.length) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealElements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -28px 0px',
    }
  );

  revealElements.forEach((el) => observer.observe(el));
}

function initSeoCanonical() {
  const canonicalUrl = window.location.origin + window.location.pathname;
  let canonical = document.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', canonicalUrl);

  let ogUrl = document.querySelector('meta[property="og:url"]');
  if (!ogUrl) {
    ogUrl = document.createElement('meta');
    ogUrl.setAttribute('property', 'og:url');
    document.head.appendChild(ogUrl);
  }
  ogUrl.setAttribute('content', canonicalUrl);
}

document.addEventListener('DOMContentLoaded', () => {
  initSeoCanonical();
  initMobileMenu();
  renderGallery();
  initLightboxEvents();
  initScrollReveal();
});
