// Qureshi Edits — Application Configuration
// Centralized configuration for all pages

(function() {
  'use strict';

  // ============================================================
  // SITE CONFIGURATION
  // ============================================================
  const CONFIG = {
    // Site metadata
    site: {
      name: 'Qureshi Edits',
      email: 'hello.qureshiedits@gmail.com',
      whatsapp: '919596362602',
      whatsappUrl: 'https://wa.me/919596362602',
      whatsappDisplay: '+91 95963 62602',
      proprietorName: 'Sahil Ahmad Lohar',
      businessAddress: 'Online Business, India',
      businessHours: 'Mon–Sat 9:00–18:00 IST (UTC+5:30)',
      businessDescription: 'Professional video editing agency serving creators and businesses worldwide',
      gstRegistered: false,
      year: new Date().getFullYear()
    },

    // Forms configuration
    forms: {
      // Google Apps Script endpoint - LIVE URL (replace with your deployed Apps Script URL)
      scriptUrl: 'https://script.google.com/macros/s/AKfycbzVoGBvWL_X4nk7ZkhXA9ILiCpMOlwHUjCWSDyVhjOhOkPO0QO3ePW9hSzaC8oJoWEH/exec',
      honeypotFieldName: 'hp_field'
    },

    // Analytics configuration - REMOVED (will be rebuilt separately)
    // analytics: { measurementId: '' },

    // Country to Currency mapping (ISO 3166-1 alpha-2 -> ISO 4217)
    countryCurrencyMap: {
      'US': 'USD', 'AU': 'AUD', 'GB': 'GBP', 'UK': 'GBP', 'EU': 'EUR',
      'IN': 'INR', 'CA': 'CAD', 'AE': 'AED', 'DE': 'EUR', 'FR': 'EUR',
      'JP': 'JPY', 'CN': 'CNY', 'BR': 'BRL', 'MX': 'MXN', 'ZA': 'ZAR',
      'KR': 'KRW', 'TR': 'TRY', 'NO': 'NOK', 'SE': 'SEK', 'DK': 'DKK',
      'PL': 'PLN', 'MY': 'MYR', 'TH': 'THB', 'ID': 'IDR', 'PH': 'PHP',
      'VN': 'VND', 'TW': 'TWD', 'CZ': 'CZK', 'HU': 'HUF', 'RO': 'RON',
      'BG': 'BGN', 'HR': 'EUR', 'RS': 'RSD', 'CH': 'CHF', 'IL': 'ILS',
      'SG': 'SGD', 'HK': 'HKD', 'NZ': 'NZD', 'EG': 'EGP', 'NG': 'NGN',
      'KE': 'KES', 'UG': 'UGX', 'TZ': 'TZS', 'ZA': 'ZAR', 'GH': 'GHS',
      'MA': 'MAD', 'DZ': 'DZD', 'LY': 'LYD', 'TN': 'TND', 'ET': 'ETB',
      'PK': 'PKR', 'BD': 'BDT', 'MM': 'MMK', 'NP': 'NPR',
      'KH': 'KHR', 'LA': 'LAK', 'MN': 'MNT', 'AF': 'AFN', 'BY': 'BYN',
      'UA': 'UAH', 'RU': 'RUB', 'KZ': 'KZT', 'UZ': 'UZS', 'KG': 'KGS',
      'TJ': 'TJS', 'TM': 'TMT', 'AM': 'AMD', 'AZ': 'AZN', 'GE': 'GEL',
      'JO': 'JOD', 'LB': 'LBP', 'SY': 'SYP', 'IQ': 'IQD', 'IR': 'IRR',
      'KW': 'KWD', 'BH': 'BHD', 'QA': 'QAR', 'OM': 'OMR', 'YE': 'YER',
      'SA': 'SAR', 'PS': 'ILS', 'CY': 'EUR', 'MT': 'EUR', 'IS': 'ISK',
      'LI': 'CHF', 'MC': 'EUR', 'SM': 'EUR', 'VA': 'EUR', 'AD': 'EUR',
      'AL': 'ALL', 'BA': 'BAM', 'MD': 'MDL', 'ME': 'EUR', 'MK': 'MKD',
      'XK': 'EUR'
    },

    // Default currency fallback
    defaultCurrency: 'USD',

    // Currency options for select dropdown (value -> label)
    currencyOptions: {
      'USD': 'USD — US Dollar', 'AUD': 'AUD — Australian Dollar', 'CAD': 'CAD — Canadian Dollar',
      'EUR': 'EUR — Euro', 'GBP': 'GBP — British Pound', 'CHF': 'CHF — Swiss Franc',
      'CNY': 'CNY — Chinese Yuan', 'JPY': 'JPY — Japanese Yen', 'INR': 'INR — Indian Rupee',
      'AED': 'AED — UAE Dirham', 'SAR': 'SAR — Saudi Riyal', 'SGD': 'SGD — Singapore Dollar',
      'HKD': 'HKD — Hong Kong Dollar', 'NZD': 'NZD — New Zealand Dollar', 'BRL': 'BRL — Brazilian Real',
      'MXN': 'MXN — Mexican Peso', 'ZAR': 'ZAR — South African Rand', 'KRW': 'KRW — South Korean Won',
      'TRY': 'TRY — Turkish Lira', 'NOK': 'NOK — Norwegian Krone', 'SEK': 'SEK — Swedish Krona',
      'DKK': 'DKK — Danish Krone', 'PLN': 'PLN — Polish Zloty', 'MYR': 'MYR — Malaysian Ringgit',
      'THB': 'THB — Thai Baht', 'IDR': 'IDR — Indonesian Rupiah', 'PHP': 'PHP — Philippine Peso',
      'VND': 'VND — Vietnamese Dong', 'TWD': 'TWD — New Taiwan Dollar', 'CZK': 'CZK — Czech Koruna',
      'HUF': 'HUF — Hungarian Forint', 'RON': 'RON — Romanian Leu', 'BGN': 'BGN — Bulgarian Lev',
      'HRK': 'HRK — Croatian Kuna', 'RSD': 'RSD — Serbian Dinar', 'RUB': 'RUB — Russian Ruble',
      'UAH': 'UAH — Ukrainian Hryvnia', 'ILS': 'ILS — Israeli Shekel', 'QAR': 'QAR — Qatari Riyal',
      'KWD': 'KWD — Kuwaiti Dinar', 'BHD': 'BHD — Bahraini Dinar', 'OMR': 'OMR — Omani Rial',
      'JOD': 'JOD — Jordanian Dinar', 'EGP': 'EGP — Egyptian Pound', 'MAD': 'MAD — Moroccan Dirham',
      'TND': 'TND — Tunisian Dinar', 'DZD': 'DZD — Algerian Dinar', 'LYD': 'LYD — Libyan Dinar',
      'NGN': 'NGN — Nigerian Naira', 'GHS': 'GHS — Ghanaian Cedi', 'KES': 'KES — Kenyan Shilling',
      'UGX': 'UGX — Ugandan Shilling', 'TZS': 'TZS — Tanzanian Shilling', 'ZMW': 'ZMW — Zambian Kwacha',
      'BWP': 'BWP — Botswanan Pula', 'NAD': 'NAD — Namibian Dollar', 'MZN': 'MZN — Mozambican Metical',
      'XAF': 'XAF — Central African CFA Franc', 'XOF': 'XOF — West African CFA Franc',
      'ARS': 'ARS — Argentine Peso', 'CLP': 'CLP — Chilean Peso', 'COP': 'COP — Colombian Peso',
      'PEN': 'PEN — Peruvian Sol', 'UYU': 'UYU — Uruguayan Peso', 'BOB': 'BOB — Bolivian Boliviano',
      'PYG': 'PYG — Paraguayan Guarani', 'VES': 'VES — Venezuelan Bolívar', 'GTQ': 'GTQ — Guatemalan Quetzal',
      'HNL': 'HNL — Honduran Lempira', 'NIO': 'NIO — Nicaraguan Córdoba', 'CRC': 'CRC — Costa Rican Colón',
      'PAB': 'PAB — Panamanian Balboa', 'DOP': 'DOP — Dominican Peso', 'CUP': 'CUP — Cuban Peso',
      'HTG': 'HTG — Haitian Gourde', 'JMD': 'JMD — Jamaican Dollar', 'TTD': 'TTD — Trinidad and Tobago Dollar',
      'BSD': 'BSD — Bahamian Dollar', 'BBD': 'BBD — Barbadian Dollar', 'XCD': 'XCD — East Caribbean Dollar',
      'FJD': 'FJD — Fijian Dollar', 'PGK': 'PGK — Papua New Guinean Kina', 'SBD': 'SBD — Solomon Islands Dollar',
      'VUV': 'VUV — Vanuatu Vatu', 'TOP': 'TOP — Tongan Pa\'anga', 'WST': 'WST — Samoan Tala',
      'AWG': 'AWG — Aruban Florin', 'ANG': 'ANG — Netherlands Antillean Guilder', 'GEL': 'GEL — Georgian Lari',
      'AMD': 'AMD — Armenian Dram', 'AZN': 'AZN — Azerbaijani Manat', 'KZT': 'KZT — Kazakhstani Tenge',
      'UZS': 'UZS — Uzbekistani Som', 'TMT': 'TMT — Turkmenistan Manat', 'KGS': 'KGS — Kyrgyzstani Som',
      'TJS': 'TJS — Tajikistani Somoni', 'MNT': 'MNT — Mongolian Tugrik', 'NPR': 'NPR — Nepalese Rupee',
      'BTN': 'BTN — Bhutanese Ngultrum', 'MVR': 'MVR — Maldivian Rufiyaa', 'LKR': 'LKR — Sri Lankan Rupee',
      'PKR': 'PKR — Pakistani Rupee', 'BDT': 'BDT — Bangladeshi Taka', 'MMK': 'MMK — Myanmar Kyat',
      'KHR': 'KHR — Cambodian Riel', 'LAK': 'LAK — Lao Kip', 'AFN': 'AFN — Afghan Afghani',
      'BYN': 'BYN — Belarusian Ruble', 'MOP': 'MOP — Macau Pataca', 'BND': 'BND — Brunei Dollar',
      'ISK': 'ISK — Icelandic Króna', 'GYD': 'GYD — Guyanese Dollar', 'SRD': 'SRD — Surinamese Dollar',
      'KPW': 'KPW — North Korean Won', 'OTHER': 'Other'
    }
  };

  // ============================================================
  // HELPER FUNCTIONS
  // ============================================================
  function getCurrencyForCountry(countryCode) {
    return CONFIG.countryCurrencyMap[countryCode] || CONFIG.defaultCurrency;
  }

  function getCurrencyOptionsHtml(selectedValue = '') {
    return Object.entries(CONFIG.currencyOptions).map(([value, label]) => `
      <option value="${value}" ${value === selectedValue ? 'selected' : ''}>${label}</option>
    `).join('');
  }

  // Expose globally
  window.QEConfig = {
    ...CONFIG,
    getCurrencyForCountry,
    getCurrencyOptionsHtml
  };

  // Site Settings Helper Functions
  window.QESiteSettings = {
    // Get site settings from localStorage with defaults (synchronous)
    get: function() {
      const defaultSettings = {
        heroHeadline: 'We don’t just edit videos.<br>We grow creator audiences.',
        heroSubline: '2.5x average audience growth across short-form, long-form, TikTok, broadcast, and podcast clients within 6 months. 159 international creators trust us with 1,900+ videos produced.',
        showreelUrl: 'https://www.youtube.com/embed/PF1tDpa_XFA?rel=0&modestbranding=1&playsinline=1&autoplay=1&mute=1',
        showreelText: 'Showreel, 45 seconds',
        trustStats: [
          { count: '159', label: 'Global Creator Clients', sub: 'Short-form creators, Long-form creators, TikTok creators, Broadcasters, Brands' },
          { count: '1,900+', label: 'Videos Produced', sub: 'Long-form, Shorts, Reels & Podcasts' },
          { count: '2.5X', label: 'Average Audience Growth', sub: 'Measured across clients within 6 months' },
          { count: '500Hr+', label: 'Time Saved for Creators', sub: 'Editing hours returned to content and strategy' }
        ],
        agencyStats: [
          { count: 159, label: 'Global Creator Clients', suffix: '', sub: 'Short-form creators, Long-form creators, TikTok creators, Broadcasters, Brands' },
          { count: 1900, label: 'Videos Produced', suffix: '+', sub: 'Across long-form, short-form & podcasts' },
          { count: 2.5, label: 'Average Audience Growth', suffix: 'X', sub: 'Measured across clients within 6 months' },
          { count: 500, label: 'Time Saved for Creators', suffix: 'Hr+', sub: 'Editing hours returned to content and strategy' }
        ],
        trialPrice: '$5',
        trialDuration: '1-minute edit',
        footerTagline: 'Video editing agency for creators and businesses.',
        footerCopyright: '© 2026 Qureshi Edits. All rights reserved.',
        email: 'hello.qureshiedits@gmail.com',
        whatsapp: '919596362602',
        whatsappDisplay: '+91 95963 62602',
        whatsappUrl: 'https://wa.me/919596362602',
        proprietorName: 'Sahil Ahmad Lohar',
        businessAddress: 'Online Business, India',
        businessHours: 'Mon–Sat 9:00–18:00 IST (UTC+5:30)',
        businessDescription: 'Professional video editing agency serving creators and businesses worldwide',
        gstRegistered: false,
        faq: [
          { question: 'How fast can you deliver?', answer: 'For most clients, short-form videos are delivered within 48 hours and long-form within 5–7 business days from the moment we receive your complete raw footage. We also offer rush delivery at an additional cost if your deadline is urgent.' },
          { question: 'How do revisions work?', answer: 'Your project scope determines the number of included revision rounds (usually 1 to 4, as agreed upfront). After submitting feedback, revisions are typically turned around within 24–48 hours. Additional rounds beyond the agreed scope are charged at a transparent per-round rate.' },
          { question: 'What do you need from me?', answer: 'All we need from you is your raw footage (shared via Google Drive, Dropbox, or Frame.io), a clear creative brief outlining your vision, and any reference videos that capture the style you want. That\'s it — our team then handles everything: scripting notes, cuts, pacing, sound design, captions, color grading, and final export.' },
          { question: 'Who owns the final files?', answer: 'You do. You own 100% of every final video we deliver. We only use work samples (with your permission) in our portfolio to showcase our capabilities.' },
          { question: 'Is my footage kept confidential?', answer: 'Absolutely. Your content is confidential. We sign NDAs upon request, never share raw footage, and delete source files after project delivery unless you ask us to keep them.' },
          { question: 'How do I pay?', answer: 'We accept Bank Transfer (SWIFT/IBAN), UPI (India), Cryptocurrency (Bitcoin/BTC and Ethereum/ETH), and Others where confirmed in your quote. Invoices are sent via email and payment is due before project start.' },
          { question: 'How much does it cost?', answer: 'Every project is custom-quoted based on length, complexity, turnaround, and revision needs. <a href="subscribe.html">Get our price list</a> for starting ranges, or <a href="custom-quote.html">request a custom quote</a> for your exact project.' },
          { question: 'Do I need to pay for a trial first?', answer: 'We charge a small $5 fee for the trial. This is a test of our creativity, pacing, and quality. It filters out non-serious inquiries and allows us to dedicate real time to your test edit.' },
          { question: 'How will this help my channel grow?', answer: 'We focus on retention, hook strength, and pacing to increase watch time and trigger the algorithm. Combined with our content strategy, our clients see an average of 2.5x audience growth.' },
          { question: 'Do you understand my niche?', answer: 'Yes. We have worked with 159+ creators across short-form, long-form, TikTok, broadcast, and podcast channels. We match you with an editor who specifically understands your platform and niche.' },
          { question: 'Who is legally responsible for orders placed on this website?', answer: 'Orders are fulfilled by Qureshi Edits. For precise legal proprietor and business-entity details, see the Terms & Conditions page or contact us at hello.qureshiedits@gmail.com.' }
        ],
        youtubeUrl: 'https://youtube.com/@qureshiedits',
        instagramUrl: 'https://instagram.com/qureshiedits',
        linkedinUrl: 'https://linkedin.com/company/qureshiedits',
        twitterUrl: 'https://twitter.com/qureshiedits',
        legalPages: [],
        homepageVideoIds: []
      };

      const saved = localStorage.getItem('qe_site_settings');
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          // One-time migration: older saved settings used {count: 250, suffix: '%', divide: 100}
          // to display "2.5X". Convert to {count: 2.5, suffix: 'X'} so the stat reads 2.5X.
          const migrateStats = (stats) => (Array.isArray(stats) ? stats.map(s =>
            (s.count === 250 && s.divide === 100 && s.suffix === '%')
              ? { count: 2.5, label: s.label, suffix: 'X', sub: s.sub }
              : s
          ) : stats);
          parsed.agencyStats = migrateStats(parsed.agencyStats);
          parsed.trustStats = migrateStats(parsed.trustStats);
          return { ...defaultSettings, ...parsed,
            trustStats: parsed.trustStats || defaultSettings.trustStats,
            agencyStats: parsed.agencyStats || defaultSettings.agencyStats,
            faq: parsed.faq || defaultSettings.faq,
            legalPages: parsed.legalPages || defaultSettings.legalPages,
            youtubeUrl: parsed.youtubeUrl || defaultSettings.youtubeUrl,
            instagramUrl: parsed.instagramUrl || defaultSettings.instagramUrl,
            linkedinUrl: parsed.linkedinUrl || defaultSettings.linkedinUrl,
            twitterUrl: parsed.twitterUrl || defaultSettings.twitterUrl
          };
        } catch(e) { console.error('Failed to parse site settings:', e); }
      }
      return defaultSettings;
    },

    // Sync fresh data from the Google Apps Script backend (admin panel changes).
    // Runs on every page load: updates localStorage ONLY when data actually
    // changed, then re-renders — so admin panel edits always reach the website.
    syncFromBackend: function() {
      if (window.__qeSyncing) return;
      const scriptUrl = QEConfig && QEConfig.forms && QEConfig.forms.scriptUrl;
      if (!scriptUrl) return;
      window.__qeSyncing = true;
      fetch(scriptUrl + '?action=admin_get_data', { cache: 'no-cache' })
        .then(r => r.json())
        .then(result => {
          // Backend may return {result:'success'} or {success:true} — accept either
          if (!result || !result.data) return;
          if (result.success !== true && result.result !== 'success') return;
          let changed = false;
          // Sync videos so the homepage featured selector works for visitors
          if (Array.isArray(result.data.videos)) {
            const next = JSON.stringify(result.data.videos);
            if (localStorage.getItem('qe_videos') !== next) {
              localStorage.setItem('qe_videos', next);
              changed = true;
            }
          }
          // Sync site settings so admin panel changes appear on the website
          if (result.data.site_settings) {
            const next = JSON.stringify(result.data.site_settings);
            if (localStorage.getItem('qe_site_settings') !== next) {
              localStorage.setItem('qe_site_settings', next);
              changed = true;
            }
          }
          // Re-render only when data actually changed (prevents an infinite loop)
          if (changed) {
            // Tell pages (portfolio gallery) that fresh data has arrived
            document.dispatchEvent(new CustomEvent('qe:data-synced', { detail: { changed: true } }));
            window.QESiteSettings.applyAll();

            // Show subtle notification for active admin sessions
            if (localStorage.getItem('qe_admin_logged_in') === 'true' &&
                typeof showSyncNotification === 'function') {
              showSyncNotification('Data updated from another session');
            }
          }
        })
        .catch(err => console.warn('Backend sync failed, using defaults:', err))
        .finally(() => { window.__qeSyncing = false; });
    },

    // Get a specific setting with fallback
    getValue: function(key, fallback) {
      const settings = this.get();
      return settings[key] !== undefined ? settings[key] : fallback;
    },

    // Render trust strip stats
    renderTrustStats: function(containerSelector) {
      const container = document.querySelector(containerSelector);
      if (!container) return;
      const settings = this.get();
      container.innerHTML = settings.trustStats.map(s => `
        <div class="trust-item">
          <h4>${s.count} ${s.label}</h4>
          <p>${s.sub}</p>
        </div>
      `).join('');
    },

    // Render agency statistics (animated counters)
    renderAgencyStats: function(containerSelector) {
      const container = document.querySelector(containerSelector);
      if (!container) return;
      const settings = this.get();
      const fmtDisplay = (s) => {
        const suffix = s.suffix || '';
        if (s.divide) return (s.count / s.divide).toFixed(1).replace(/\.0$/, '') + suffix;
        return s.count.toLocaleString() + suffix;
      };
      container.innerHTML = settings.agencyStats.map(s => `
        <div class="stat-card">
          <div class="stat-number" data-count="${s.count}" data-suffix="${s.suffix || ''}" ${s.divide ? `data-divide="${s.divide}"` : ''}>${fmtDisplay(s)}</div>
          <div class="stat-label">${s.label}</div>
          <div class="stat-sub">${s.sub}</div>
        </div>
      `).join('');
    },

    // Render FAQ
    renderFAQ: function(containerSelector) {
      const container = document.querySelector(containerSelector);
      if (!container) return;
      const settings = this.get();
      if (!settings.faq || settings.faq.length === 0) return;
      container.innerHTML = settings.faq.map((f, i) => `
        <div class="faq-item" style="animation-delay: ${i * 0.1}s;">
          <button class="faq-question">
            <h3 class="text-slide-up-3d">${f.question}</h3>
            <span class="faq-icon">+</span>
          </button>
          <div class="faq-answer">
            <p class="text-slide-up-3d" style="animation-delay: 0.1s;">${f.answer}</p>
          </div>
        </div>
      `).join('');

      // Re-initialize FAQ accordion functionality
      if (window.QEUtils && window.QEUtils.initFAQ) {
        window.QEUtils.initFAQ();
      }
    },

    // Render editor count in trust strip
    // (Legacy: the #editor-count-display element no longer exists; kept as no-op for older localStorage data)

    // Update hero content
    renderHero: function() {
      const settings = this.get();

      // Hero headline
      const headlineEl = document.querySelector('.hero-content h1');
      if (headlineEl) {
        headlineEl.innerHTML = settings.heroHeadline;
      }

      // Hero subline
      const sublineEl = document.querySelector('.hero-subline');
      if (sublineEl) {
        sublineEl.textContent = settings.heroSubline;
      }

      // Showreel
      // In the current markup #showreel IS the <iframe> element. Setting innerHTML on an
      // <iframe> throws InvalidStateError and aborts the whole DOM load handler (which is
      // what broke the Chat dropdown). Update its src instead; fall back to container-render
      // only if the element turns out to be a plain div.
      const showreelEl = document.getElementById('showreel');
      if (showreelEl) {
        if (showreelEl.tagName === 'IFRAME') {
          if (settings.showreelUrl) {
            // Normalize: any YouTube URL (watch/youtu.be/shorts/embed) becomes a valid
            // embed URL with autoplay+mute params so the showreel always auto-plays.
            const normalized = (window.QEUtils && window.QEUtils.buildYouTubeEmbedUrl(settings.showreelUrl)) || settings.showreelUrl;
            if (normalized !== showreelEl.src) {
              showreelEl.src = normalized;
            }
          }
        } else if (settings.showreelUrl) {
          const embedUrl = (window.QEUtils && window.QEUtils.buildYouTubeEmbedUrl(settings.showreelUrl)) || settings.showreelUrl;
          showreelEl.innerHTML = `
            <iframe src="${embedUrl}"
                    title="Qureshi Edits Showreel"
                    frameborder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowfullscreen
                    style="width: 100%; height: 100%; border-radius: var(--radius);">
            </iframe>
          `;
        } else if (settings.showreelText) {
          showreelEl.innerHTML = `
            <div class="play-btn">
              <div class="play-icon"></div>
            </div>
            <p style="color: var(--soft-white); font-weight: 600;">${settings.showreelText}</p>
            <p style="font-size: 0.85rem; margin-top: 0.25rem;">[Tap to play]</p>
          `;
        }
      }
    },

    // Update footer content
    renderFooter: function() {
      const settings = this.get();

      // Footer tagline
      const taglineEl = document.querySelector('.footer-brand p');
      if (taglineEl) {
        taglineEl.textContent = settings.footerTagline;
      }

      // Footer copyright
      const copyrightEl = document.querySelector('.footer-bottom p');
      if (copyrightEl) {
        copyrightEl.textContent = settings.footerCopyright;
      }

      // Update email links
      document.querySelectorAll('a[href^="mailto:"]').forEach(link => {
        if (link.href.includes('hello.qureshiedits') || link.href.includes('qureshiedits')) {
          link.href = `mailto:${settings.email}`;
          link.textContent = link.textContent.replace(/hello\.qureshiedits@gmail\.com/, settings.email);
        }
      });

      // Update WhatsApp links
      document.querySelectorAll('a[href^="https://wa.me/"]').forEach(link => {
        link.href = settings.whatsappUrl;
      });

      // Update WhatsApp number displays
      document.querySelectorAll('[id*="chat"], .chat-option').forEach(el => {
        if (el.textContent.includes('9596362602') || el.textContent.includes('919596362602')) {
          el.textContent = el.textContent.replace(/91?9596362602/, settings.whatsapp);
        }
      });
    },

    // Update social links
    renderSocialLinks: function() {
      const settings = this.get();

      // Map each element (by ID) to the settings value that controls its href.
      // Covers both the footer icon links and the "Follow Us" section cards.
      const idToSetting = {
        'footer-youtube': settings.youtubeUrl,
        'footer-instagram': settings.instagramUrl,
        'footer-linkedin': settings.linkedinUrl,
        'footer-twitter': settings.twitterUrl,
        'fu-youtube': settings.youtubeUrl,
        'fu-instagram': settings.instagramUrl,
        'fu-twitter': settings.twitterUrl,
        'fu-linkedin': settings.linkedinUrl
      };

      Object.entries(idToSetting).forEach(([id, url]) => {
        if (url && url.trim()) {
          const el = document.getElementById(id);
          if (el) el.href = url;
        }
      });
    },

    // Update trial price displays
    renderTrialPrice: function() {
      const settings = this.get();

      // Update all trial price buttons/links
      document.querySelectorAll('.btn, a, button, span').forEach(el => {
        const text = el.textContent.trim();
        // Match patterns like "$5", "Trial Edit: $5", "Order a trial edit: $5"
        if (text.includes('$5') && (text.toLowerCase().includes('trial') || text.toLowerCase().includes('5'))) {
          el.textContent = text.replace(/\$5/g, settings.trialPrice);
        }
        if (text.includes('1-minute edit') || text.includes('1 minute edit')) {
          el.textContent = text.replace(/1-minute edit|1 minute edit/gi, settings.trialDuration);
        }
      });
    },

    // Initialize all site settings on page load
    init: function() {
      // Wait for DOM to be ready
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => this.applyAll());
      } else {
        this.applyAll();
      }
    },

    applyAll: function() {
      this.renderHero();
      this.renderFooter();
      this.renderSocialLinks();
      this.renderTrialPrice();
      this.renderTrustStats('.trust-grid');
      this.renderAgencyStats('#stats-grid');
      this.renderFAQ('.faq-grid');
      this.renderHomepageVideos();

      // Initialize FAQ accordions if utility exists
      if (window.QEUtils && window.QEUtils.initFAQ) {
        window.QEUtils.initFAQ();
      }

      // Initialize animated counters if utility exists
      if (window.animateCounters) {
        window.animateCounters();
      }

      // Pull the latest admin panel data from the backend; re-renders if it changed.
      this.syncFromBackend();
    },

    // Render homepage featured videos: up to 3 short-form + 3 long-form,
    // chosen in the admin panel (settings.homepageVideoIds). Hides gracefully when empty.
    renderHomepageVideos: function() {
      const settings = this.get();
      const homepageVideoIds = settings.homepageVideoIds || [];
      const workSection = document.getElementById('work');
      if (!workSection) return;

      // Load videos from localStorage (synced from the backend by syncFromBackend)
      const savedVideos = localStorage.getItem('qe_videos');
      let videos = [];
      if (savedVideos) {
        try { videos = JSON.parse(savedVideos); }
        catch (e) { console.error('Failed to parse qe_videos:', e); }
      }
      if (!Array.isArray(videos)) videos = [];

      const normalizeCat = (c) => String(c || '').toLowerCase().trim();
      const isShort = (v) => {
        // Check singular 'category' field first, then fall back to 'categories' array
        if (v.category) return normalizeCat(v.category) === 'short-form';
        if (Array.isArray(v.categories)) return v.categories.some(cat => normalizeCat(cat) === 'short-form');
        return false;
      };

      const idSet = new Set((homepageVideoIds || []).map(String));
      const selected = (Array.isArray(videos) ? videos : []).filter(v => idSet.has(String(v.id)));
      const shortPicks = selected.filter(isShort).slice(0, 3);
      const longPicks = selected.filter(v => !isShort(v)).slice(0, 3);

      // If nothing is marked for the home page, show a clean empty state (no broken area).
      if (shortPicks.length === 0 && longPicks.length === 0) {
        workSection.querySelectorAll('.featured-videos, .work-grid').forEach(el => {
          if (!el.closest('.showreel-container')) el.remove();
        });
        workSection.querySelectorAll('h3').forEach(h => {
          const t = h.textContent.trim();
          if (t === 'Long-Form Videos' || t === 'Short-Form & Ads') h.parentElement.remove();
        });
        const prev = workSection.querySelector('.featured-empty');
        if (prev) prev.remove();
        const empty = document.createElement('div');
        empty.className = 'featured-empty';
        empty.style.cssText = 'text-align:center;padding:2.5rem 1rem;color:var(--cool-silver,#AEB8C7);';
        empty.innerHTML = '<p style="font-size:1rem;">Our latest client work is coming soon.</p>';
        const disclaimer = workSection.querySelector('div[style*="rgba(37, 99, 235, 0.08)"]');
        if (disclaimer) workSection.insertBefore(empty, disclaimer);
        else workSection.appendChild(empty);
        return;
      }

      function formatLabel(value) {
        if (!value) return '';
        return String(value).split('-').map(w => w ? w.charAt(0).toUpperCase() + w.slice(1) : w).join(' ');
      }

      const buildCard = (video, orientation) => {
        const link = video.youtube_url || video.link || '';
        const subcats = Array.isArray(video.subcategory) ? video.subcategory : (video.subcategory ? [video.subcategory] : []);
        const subDisplay = subcats.map(formatLabel).filter(Boolean).join(', ');
        const esc = (s) => (window.QEUtils && window.QEUtils.escapeHtml) ? window.QEUtils.escapeHtml(s) : s;
        const player = (window.QEUtils && window.QEUtils.buildVideoCard)
          ? window.QEUtils.buildVideoCard(link, { title: video.title, orientation: orientation })
          : `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;background:var(--deep-navy);color:var(--cool-silver);">Video Preview</div>`;
        return `
          <div class="work-card" style="background: var(--deep-navy); overflow: hidden;">
            <div class="work-thumbnail" style="aspect-ratio:${orientation === 'vertical' ? '9/16' : '16/9'}; position: relative;">
              ${player}
            </div>
            <div class="work-info">
              <h3 style="font-size: 1rem;">${esc(video.title)}</h3>
              ${subDisplay ? `<span class="work-tag">${esc(subDisplay)}</span>` : ''}
            </div>
          </div>`;
      };

      // Remove any previously rendered featured section
      const prev = workSection.querySelector('.featured-videos');
      if (prev) prev.remove();

      // Remove the static placeholder cards so only real, admin-selected videos show
      workSection.querySelectorAll(':scope .work-grid, :scope > div > .work-grid').forEach(el => {
        if (!el.closest('.featured-videos')) el.remove();
      });
      workSection.querySelectorAll('h3').forEach(h => {
        const t = h.textContent.trim();
        if (t === 'Long-Form Videos' || t === 'Short-Form & Ads') h.parentElement.remove();
      });

      const featuredDiv = document.createElement('div');
      featuredDiv.className = 'featured-videos';

      const longBlock = longPicks.length ? `
        <h3 style="color: var(--ice-cyan); border-left: 4px solid var(--electric-blue); padding-left: 1rem; margin: 0 0 1.25rem;">Long-Form</h3>
        <div class="work-grid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 1.5rem; margin-bottom: 2rem;">
          ${longPicks.map(v => buildCard(v, 'horizontal')).join('')}
        </div>` : '';

      const shortBlock = shortPicks.length ? `
        <h3 style="color: var(--ice-cyan); border-left: 4px solid var(--electric-blue); padding-left: 1rem; margin: 0 0 1.25rem;">Short-Form</h3>
        <div class="work-grid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 1.5rem;">
          ${shortPicks.map(v => buildCard(v, 'vertical')).join('')}
        </div>` : '';

      featuredDiv.innerHTML = longBlock + shortBlock;

      const disclaimer = workSection.querySelector('div[style*="rgba(37, 99, 235, 0.08)"]');
      if (disclaimer) workSection.insertBefore(featuredDiv, disclaimer);
      else workSection.appendChild(featuredDiv);
    }
  };

  // Auto-initialize on load
  window.QESiteSettings.init();
})();
