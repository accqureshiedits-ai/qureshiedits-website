// Qureshi Edits — Shared Utilities
// Common functions used across all pages

(function() {
  'use strict';

  // ============================================================
  // HTML ESCAPE — Single source of truth for XSS prevention
  // ============================================================
  function escapeHtml(str) {
    if (!str) return '';
    return String(str).replace(/[&<>"']/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  // ============================================================
  // YOUTUBE URL HELPERS — normalize any YouTube URL to an embed URL
  // ============================================================
  function extractYouTubeId(input) {
    if (!input) return null;
    const s = String(input).trim();
    // Bare 11-char video ID
    if (/^[a-zA-Z0-9_-]{11}$/.test(s)) return s;
    const patterns = [
      /youtube\.com\/embed\/([a-zA-Z0-9_-]{11})/,
      /youtube\.com\/watch\?v=([a-zA-Z0-9_-]{11})/,
      /youtu\.be\/([a-zA-Z0-9_-]{11})/,
      /youtube\.com\/shorts\/([a-zA-Z0-9_-]{11})/,
      /youtube\.com\/(?:v|live)\/([a-zA-Z0-9_-]{11})/,
      /[?&]v=([a-zA-Z0-9_-]{11})/
    ];
    for (const p of patterns) {
      const m = s.match(p);
      if (m) return m[1];
    }
    return null;
  }

  function buildYouTubeEmbedUrl(input) {
    const id = extractYouTubeId(input);
    if (!id) return null;
    return `https://www.youtube.com/embed/${id}?rel=0&modestbranding=1&playsinline=1&autoplay=1&mute=1`;
  }

  // ─── Multi-platform video helpers ──────────────────────────────────────
  // Whitelisted platforms: YouTube, Vimeo, Wistia, TikTok, Instagram,
  // Facebook, Google Drive, and direct video files (.mp4/.webm/.ogg/.mov).
  // Anything else returns type 'unknown' with a clear error message.

  function escapeAttr(str) {
    return String(str == null ? '' : str).replace(/[&<>"']/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  function parseVideoUrl(url) {
    const out = { type: 'unknown', id: null, embedUrl: null, thumbnail: null, watchUrl: url || '', orientation: 'unknown', platform: '', error: null };
    if (!url) { out.error = 'No video link was provided.'; return out; }
    const u = String(url).trim();
    let m;

    // YouTube (watch / youtu.be / shorts / embed / v / live / ?v=)
    m = u.match(/youtube\.com\/(?:watch\?v=|embed\/|shorts\/|v\/|live\/)([a-zA-Z0-9_-]{11})/i)
      || u.match(/youtu\.be\/([a-zA-Z0-9_-]{11})/i)
      || u.match(/[?&]v=([a-zA-Z0-9_-]{11})/);
    if (m) {
      const id = m[1];
      const isShort = /youtube\.com\/shorts\//i.test(u);
      Object.assign(out, {
        type: 'youtube', id, platform: 'YouTube',
        embedUrl: `https://www.youtube.com/embed/${id}?rel=0&modestbranding=1&playsinline=1&autoplay=0&mute=1`,
        thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
        watchUrl: `https://www.youtube.com/watch?v=${id}`,
        orientation: isShort ? 'vertical' : 'horizontal'
      });
      return out;
    }

    // Vimeo
    m = u.match(/player\.vimeo\.com\/video\/(\d+)/i) || u.match(/vimeo\.com\/(?:video\/)?(\d+)/i);
    if (m) {
      const id = m[1];
      Object.assign(out, {
        type: 'vimeo', id, platform: 'Vimeo',
        embedUrl: `https://player.vimeo.com/video/${id}?title=0&byline=0&portrait=0&muted=1&autoplay=0`,
        watchUrl: `https://vimeo.com/${id}`,
        orientation: 'horizontal'
      });
      return out;
    }

    // Wistia
    m = u.match(/wistia\.com\/(?:medias|embed|player\/)([a-z0-9]+)/i);
    if (m) {
      const id = m[1];
      Object.assign(out, {
        type: 'wistia', id, platform: 'Wistia',
        embedUrl: `https://fast.wistia.net/embed/iframe/${id}?autoPlay=false&muted=true`,
        thumbnail: `https://fast.wistia.com/assets/embeds/iframe/${id}/poster.jpg`,
        watchUrl: `https://wistia.com/medias/${id}`,
        orientation: 'horizontal'
      });
      return out;
    }

    // TikTok
    m = u.match(/tiktok\.com\/(@[a-zA-Z0-9._]+)?\/(?:video|embed\/v2)\/([a-zA-Z0-9]+)/i);
    if (m) {
      const user = (m[1] || '').replace('@', '');
      const id = m[2];
      Object.assign(out, {
        type: 'tiktok', id, platform: 'TikTok',
        embedUrl: `https://www.tiktok.com/embed/v2/${id}`,
        watchUrl: user ? `https://www.tiktok.com/@${user}/video/${id}` : `https://www.tiktok.com/video/${id}`,
        orientation: 'vertical'
      });
      return out;
    }

    // Instagram (Reels or posts)
    m = u.match(/instagram\.com\/(reel|reels|p)\/([a-zA-Z0-9_-]+)/i);
    if (m) {
      const pid = m[2];
      Object.assign(out, {
        type: 'instagram', id: pid, platform: 'Instagram',
        embedUrl: `https://www.instagram.com/p/${pid}/embed/`,
        watchUrl: `https://www.instagram.com/p/${pid}/`,
        orientation: 'vertical'
      });
      return out;
    }

    // Facebook video
    m = u.match(/facebook\.com\/[^\/]*\/videos\/([a-zA-Z0-9]+)/i)
      || u.match(/fb\.watch\/([a-zA-Z0-9]+)/i)
      || u.match(/facebook\.com\/watch\/\?v=([a-zA-Z0-9]+)/i);
    if (m) {
      const id = m[1];
      const href = encodeURIComponent(`https://www.facebook.com/watch/?v=${id}`);
      Object.assign(out, {
        type: 'facebook', id, platform: 'Facebook',
        embedUrl: `https://www.facebook.com/plugins/video.php?href=${href}&show_text=false&width=560`,
        watchUrl: `https://www.facebook.com/watch/?v=${id}`,
        orientation: 'horizontal'
      });
      return out;
    }

    // Google Drive
    m = u.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/i);
    if (m) {
      const id = m[1];
      Object.assign(out, {
        type: 'drive', id, platform: 'Google Drive',
        embedUrl: `https://drive.google.com/file/d/${id}/preview`,
        watchUrl: `https://drive.google.com/file/d/${id}/view`,
        orientation: 'horizontal'
      });
      return out;
    }

    // Direct video file
    if (/\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(u)) {
      Object.assign(out, { type: 'direct', id: u, embedUrl: u, platform: 'Video file', orientation: 'horizontal' });
      return out;
    }

    out.error = 'Not a supported link. Please paste a link from YouTube, Vimeo, Wistia, TikTok, Instagram, Facebook, Google Drive, or a direct .mp4 / .webm file.';
    return out;
  }

  // Branded placeholder image (used when a platform has no public thumbnail).
  function platformPlaceholder(platform) {
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='600' height='338'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#080B12'/><stop offset='1' stop-color='#111A2E'/></linearGradient></defs><rect width='600' height='338' fill='url(#g)'/><circle cx='300' cy='150' r='46' fill='#2563EB'/><path d='M286 130 L322 150 L286 170 Z' fill='#fff'/><text x='300' y='235' fill='#56C8FF' font-family='Inter, sans-serif' font-size='26' font-weight='700' text-anchor='middle'>${escapeAttr(platform || 'Video')}</text><text x='300' y='262' fill='#AEB8C7' font-family='Inter, sans-serif' font-size='15' text-anchor='middle'>Tap to play</text></svg>`;
    return 'data:image/svg+xml,' + encodeURIComponent(svg);
  }

  // Returns a ready-to-insert IFRAME (or <video>) for a supported link.
  function buildVideoEmbedHtml(url, options = {}) {
    const title = (options && options.title) || 'Video';
    const v = parseVideoUrl(url);
    if (v.type === 'direct') {
      return `<video src="${escapeAttr(v.embedUrl)}" controls playsinline preload="none" style="width:100%;height:100%;object-fit:contain;background:#000;"></video>`;
    }
    if (v.embedUrl) {
      return `<iframe src="${escapeAttr(v.embedUrl)}" title="${escapeAttr(title)}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen style="width:100%;height:100%;border:0;display:block;"></iframe>`;
    }
    return `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;background:var(--deep-navy,#111A2E);color:var(--cool-silver,#AEB8C7);">Unsupported video URL</div>`;
  }

  // A "click to load" video card: shows a thumbnail + play button and only loads
  // the real player on the first click (keeps the page fast, never autoplays).
  // Includes a "Watch on [platform]" fallback link.
  function buildVideoCard(url, opts = {}) {
    const title = opts.title || 'Video';
    const v = parseVideoUrl(url);
    const vertical = opts.orientation ? opts.orientation === 'vertical' : (v.orientation === 'vertical');
    const ar = vertical ? 'aspect-ratio:9/16;' : 'aspect-ratio:16/9;';
    const watchStyle = 'position:absolute;right:.5rem;bottom:.5rem;z-index:3;font-size:.7rem;color:#fff;background:rgba(8,11,18,.8);padding:.25rem .55rem;border-radius:6px;text-decoration:none;';

    if (v.type === 'direct') {
      return `<div class="qe-vcard" data-kind="direct" style="${ar}position:relative;width:100%;overflow:hidden;border-radius:8px;background:#000;">
        <video controls playsinline preload="none" style="width:100%;height:100%;object-fit:contain;background:#000;">${escapeHtml(v.embedUrl)}</video>
        <a class="qe-vcard-watch" href="${escapeAttr(v.watchUrl || v.embedUrl)}" target="_blank" rel="noopener noreferrer" style="${watchStyle}">Open file</a>
      </div>`;
    }

    if (v.type === 'unknown') {
      return `<div class="qe-vcard" data-kind="unknown" style="${ar}position:relative;width:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.5rem;background:var(--deep-navy,#111A2E);color:var(--cool-silver,#AEB8C7);border-radius:8px;padding:1rem;text-align:center;">
        <div style="font-weight:600;color:var(--soft-white,#F5F7FA);">Video unavailable</div>
        <div style="font-size:.8rem;">${escapeHtml(v.error || 'This link is not supported.')}</div>
        ${v.watchUrl ? `<a href="${escapeAttr(v.watchUrl)}" target="_blank" rel="noopener noreferrer" style="color:var(--ice-cyan,#56C8FF);font-size:.85rem;">Open the link</a>` : ''}
      </div>`;
    }

    const imgTag = v.thumbnail
      ? `<img src="${escapeAttr(v.thumbnail)}" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;" onerror="this.remove();var p=this.parentNode.querySelector('.qe-vcard-ph');if(p)p.style.display='flex';"/>`
      : '';
    const phTag = `<div class="qe-vcard-ph" style="display:${v.thumbnail ? 'none' : 'flex'};position:absolute;inset:0;align-items:center;justify-content:center;background:url('${platformPlaceholder(v.platform)}') center/cover no-repeat,#0B1020;"></div>`;

    return `<div class="qe-vcard" data-kind="embed" data-embed="${escapeAttr(v.embedUrl)}" data-watch="${escapeAttr(v.watchUrl)}" data-platform="${escapeAttr(v.platform)}" style="${ar}position:relative;width:100%;overflow:hidden;border-radius:8px;background:#000;">
      ${imgTag}
      ${phTag}
      <button type="button" class="qe-vcard-play" aria-label="Play ${escapeAttr(title)}" style="position:absolute;inset:0;margin:auto;width:56px;height:56px;border-radius:50%;border:0;background:rgba(37,99,235,.9);color:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer;z-index:2;"><span style="width:0;height:0;border-top:11px solid transparent;border-bottom:11px solid transparent;border-left:18px solid #fff;margin-left:4px;"></span></button>
      <a class="qe-vcard-watch" href="${escapeAttr(v.watchUrl)}" target="_blank" rel="noopener noreferrer" style="${watchStyle}">Watch on ${escapeAttr(v.platform)}</a>
    </div>`;
  }

  // Global click handler that lazy-loads the player inside a .qe-vcard on first click.
  function qeHandleLazyVideoClick(e) {
    const play = e.target.closest && e.target.closest('.qe-vcard-play');
    if (!play) return;
    const card = play.closest('.qe-vcard');
    if (!card || card.dataset.kind !== 'embed') return;
    if (card.querySelector('iframe')) return;
    const iframe = document.createElement('iframe');
    iframe.src = card.dataset.embed;
    iframe.title = 'Video player';
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
    iframe.setAttribute('allowfullscreen', '');
    iframe.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;border:0;background:#000;';
    card.innerHTML = '';
    card.appendChild(iframe);
    if (card.dataset.watch) {
      const a = document.createElement('a');
      a.href = card.dataset.watch;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.className = 'qe-vcard-watch';
      a.style.cssText = 'position:absolute;right:.5rem;bottom:.5rem;z-index:3;font-size:.7rem;color:#fff;background:rgba(8,11,18,.8);padding:.25rem .55rem;border-radius:6px;text-decoration:none;';
      a.textContent = 'Watch on ' + (card.dataset.platform || 'video');
      card.appendChild(a);
    }
  }
  if (typeof document !== 'undefined') {
    const _qeBind = function () { document.addEventListener('click', qeHandleLazyVideoClick); };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', _qeBind);
    else _qeBind();
  }

  // ============================================================
  // FORM UTILITIES
  // ============================================================
  const HONEYPOT_FIELD_NAME = 'hp_field'; // Standardized honeypot field name

  function createHoneypotField() {
    return `<div class="form-group" style="display: none;" aria-hidden="true">
      <label for="${HONEYPOT_FIELD_NAME}">Website</label>
      <input type="text" id="${HONEYPOT_FIELD_NAME}" name="${HONEYPOT_FIELD_NAME}" tabindex="-1" autocomplete="off" />
    </div>`;
  }

  function checkHoneypot(form) {
    const hpField = form.querySelector(`#${HONEYPOT_FIELD_NAME}`);
    return hpField && hpField.value !== '';
  }

  // Email validation — RFC 5322 compliant (simplified but effective)
  function isValidEmail(email) {
    const re = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;
    return re.test(email);
  }

  function validateRequiredFields(form) {
    const requiredFields = form.querySelectorAll('[required]');
    let valid = true;
    requiredFields.forEach(field => {
      if (!field.value.trim()) {
        valid = false;
        field.style.borderColor = '#ef4444';
      } else {
        field.style.borderColor = '';
      }
    });
    const emailField = form.querySelector('input[type="email"]');
    if (emailField && !isValidEmail(emailField.value.trim())) {
      valid = false;
      emailField.style.borderColor = '#ef4444';
    }
    return valid;
  }

  function setFormSubmitting(form, submitBtn, submittingText) {
    submitBtn.disabled = true;
    submitBtn.textContent = submittingText;
  }

  function resetFormSubmit(form, submitBtn, originalText) {
    submitBtn.disabled = false;
    submitBtn.textContent = originalText;
  }

  function showFormSuccess(form, title, message, ctaText = 'Back to Home', ctaHref = 'index.html') {
    form.innerHTML = `
      <div role="status" aria-live="polite" style="text-align: center; padding: 2rem 1rem;">
        <div style="width: 80px; height: 80px; background: rgba(37, 99, 235, 0.15); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 1.5rem;">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#2563EB" stroke-width="2">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
        </div>
        <h3 style="color: var(--soft-white); font-size: 1.5rem; margin-bottom: 0.5rem;">${escapeHtml(title)}</h3>
        <p style="color: var(--cool-silver); margin-bottom: 1.5rem;">${escapeHtml(message)}</p>
        <a href="${escapeHtml(ctaHref)}" class="btn btn-primary">${escapeHtml(ctaText)}</a>
      </div>
    `;
    const statusEl = form.querySelector('[role="status"]');
    if (statusEl) statusEl.focus();
  }

  // ============================================================
  // UI COMPONENTS — Reusable across pages
  // ============================================================
  function initMobileNav() {
    const toggle = document.querySelector('.mobile-toggle');
    const navLinks = document.querySelector('.nav-links');
    if (toggle && navLinks) {
      // Add click handler to toggle class
      toggle.addEventListener('click', (e) => {
        e.stopPropagation();
        navLinks.classList.toggle('active');
        const isOpen = navLinks.classList.contains('active');
        toggle.innerHTML = isOpen ? '✕' : '☰';
        toggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Toggle navigation menu');
      });

      // Close menu when clicking a link (for single-page navigation)
      navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
          if (link.getAttribute('href').startsWith('#')) {
            navLinks.classList.remove('active');
            toggle.innerHTML = '☰';
            toggle.setAttribute('aria-label', 'Toggle navigation menu');
          }
        });
      });

      // Close menu when clicking outside
      document.addEventListener('click', (e) => {
        if (!navLinks.contains(e.target) && !toggle.contains(e.target)) {
          navLinks.classList.remove('active');
          toggle.innerHTML = '☰';
          toggle.setAttribute('aria-label', 'Toggle navigation menu');
        }
      });

      // Close menu on escape key
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          navLinks.classList.remove('active');
          toggle.innerHTML = '☰';
          toggle.setAttribute('aria-label', 'Toggle navigation menu');
        }
      });
    }
  }

  function initChatDropdown() {
    const chatBtn = document.getElementById('chat-with-us-btn');
    const chatDropdown = document.getElementById('chat-dropdown');
    const chatClose = document.getElementById('chat-close');
    if (chatBtn && chatDropdown) {
      chatBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        chatDropdown.style.display = chatDropdown.style.display === 'flex' ? 'none' : 'flex';
      });
      if (chatClose) {
        chatClose.addEventListener('click', () => {
          chatDropdown.style.display = 'none';
        });
      }
      document.addEventListener('click', (e) => {
        if (!chatDropdown.contains(e.target) && e.target !== chatBtn) {
          chatDropdown.style.display = 'none';
        }
      });
    }
  }

  function initScrollIndicator() {
    const indicator = document.getElementById('scroll-indicator');
    if (!indicator) return;
    window.addEventListener('scroll', () => {
      if (window.scrollY > 300) {
        indicator.style.display = 'flex';
        indicator.classList.add('visible');
      } else {
        indicator.classList.remove('visible');
        setTimeout(() => {
          if (!indicator.classList.contains('visible')) {
            indicator.style.display = 'none';
          }
        }, 300);
      }
    });
    indicator.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  function initParticles() {
    const container = document.getElementById('particles-container');
    if (!container) return;
    const particleCount = window.innerWidth < 768 ? 15 : 30;
    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('div');
      particle.className = 'particle';
      particle.style.left = Math.random() * 100 + '%';
      particle.style.animationDelay = Math.random() * 15 + 's';
      particle.style.animationDuration = (10 + Math.random() * 10) + 's';
      particle.style.width = particle.style.height = (2 + Math.random() * 4) + 'px';
      container.appendChild(particle);
    }
  }

  function initMouseParallax(selector = '.card-3d, .work-card, .service-card, .workflow-step, .review-marquee-card, .stat-card, .case-study-box, .showreel-container, .form-container-box, .form-control, .btn, .video-card, .filter-btn, .review-card-static') {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const cards = document.querySelectorAll(selector);
    let ticking = false;
    document.addEventListener('mousemove', (e) => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const { clientX, clientY } = e;
          const centerX = window.innerWidth / 2;
          const centerY = window.innerHeight / 2;
          const deltaX = (clientX - centerX) / centerX;
          const deltaY = (clientY - centerY) / centerY;
          cards.forEach(card => {
            const rect = card.getBoundingClientRect();
            const cardCenterX = rect.left + rect.width / 2;
            const cardCenterY = rect.top + rect.height / 2;
            const distance = Math.hypot(clientX - cardCenterX, clientY - cardCenterY);
            if (distance < 400) {
              const intensity = (1 - distance / 400) * 6;
              card.style.transform = `perspective(1000px) rotateX(${-deltaY * intensity}deg) rotateY(${deltaX * intensity}deg) translateZ(10px)`;
            }
          });
          ticking = false;
        });
        ticking = true;
      }
    });
    document.addEventListener('mouseleave', () => {
      cards.forEach(card => { card.style.transform = ''; });
    });
  }

  function init3DEffects() {
    initParticles();
    initScrollIndicator();
    initMouseParallax();
  }

  // ============================================================
  // FAQ ACCORDION
  // ============================================================
  function initFAQ() {
    document.querySelectorAll('.faq-question').forEach(button => {
      button.addEventListener('click', () => {
        const item = button.closest('.faq-item');
        const isOpen = item.classList.contains('open');

        // Close all other FAQ items
        document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));

        // Toggle current item
        if (!isOpen) {
          item.classList.add('open');
        }
      });
    });
  }

  // ============================================================
  // LOCALSTORAGE HELPERS
  // ============================================================
  function getFromStorage(key, fallback) {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function saveToStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.warn('Failed to save to localStorage:', key);
    }
  }

  // ============================================================
  // EXPORT GLOBAL UTILITIES
  // ============================================================
  window.QEUtils = {
    escapeHtml,
    createHoneypotField,
    checkHoneypot,
    isValidEmail,
    validateRequiredFields,
    setFormSubmitting,
    resetFormSubmit,
    showFormSuccess,
    initMobileNav,
    initChatDropdown,
    init3DEffects,
    initFAQ,
    extractYouTubeId,
    buildYouTubeEmbedUrl,
    parseVideoUrl,
    buildVideoEmbedHtml,
    buildVideoCard,
    platformPlaceholder,
    getFromStorage,
    saveToStorage,
    HONEYPOT_FIELD_NAME,
    qeHandleLazyVideoClick
  };
})();