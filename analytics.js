// Qureshi Edits Analytics Tracker
// Google Analytics 4 + Local analytics
(function() {
  'use strict';

  // ============================================================
  // GOOGLE ANALYTICS 4
  // ============================================================
  const GA_MEASUREMENT_ID = 'G-07KKJD1ZC7';

  // Load GA4 script with error handling
  function loadGA4() {
    if (window.gtag) return; // Already loaded

    try {
      window.dataLayer = window.dataLayer || [];
      window.gtag = function() {
        window.dataLayer.push(arguments);
      };
      window.gtag('js', new Date());
      window.gtag('config', GA_MEASUREMENT_ID);

      // Inject GA4 script
      const script = document.createElement('script');
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
      script.onerror = () => console.warn('[QE Analytics] GA4 script failed to load');
      document.head.appendChild(script);
    } catch (err) {
      console.error('[QE Analytics] Failed to initialize:', err);
    }
  }

  // Initialize GA4 on first page load
  loadGA4();

  // Track page views locally AND via GA4
  function trackPageView() {
    try {
      // Local tracking
      const metrics = JSON.parse(localStorage.getItem('qe_metrics') || '{"visitors":0,"leads":0,"subscribers":0}');
      metrics.visitors = (metrics.visitors || 0) + 1;
      localStorage.setItem('qe_metrics', JSON.stringify(metrics));

      // Track activity
      const activities = JSON.parse(localStorage.getItem('qe_activity') || '[]');
      activities.push({
        timestamp: new Date().toISOString(),
        message: `Page view: ${window.location.pathname}`
      });
      localStorage.setItem('qe_activity', JSON.stringify(activities.slice(-50))); // Keep last 50

      // GA4 page_view event
      if (window.gtag) {
        window.gtag('event', 'page_view', {
          page_path: window.location.pathname,
          page_title: document.title
        });
      }
    } catch (err) {
      console.error('[QE Analytics] trackPageView failed:', err);
    }
  }

  // Track lead generation locally AND via GA4
  function trackLead(type) {
    try {
      const metrics = JSON.parse(localStorage.getItem('qe_metrics') || '{"visitors":0,"leads":0,"subscribers":0}');
      if (type === 'subscriber') {
        metrics.subscribers = (metrics.subscribers || 0) + 1;
      } else {
        metrics.leads = (metrics.leads || 0) + 1;
      }
      localStorage.setItem('qe_metrics', JSON.stringify(metrics));

      // Log activity
      const activities = JSON.parse(localStorage.getItem('qe_activity') || '[]');
      activities.push({
        timestamp: new Date().toISOString(),
        message: `${type} generated`
      });
      localStorage.setItem('qe_activity', JSON.stringify(activities.slice(-50)));

      // GA4 generate_lead event
      if (window.gtag) {
        window.gtag('event', 'generate_lead', {
          lead_type: type,
          currency: 'USD',
          value: type === 'subscriber' ? 0 : 5 // $5 trial edit
        });
      }
    } catch (err) {
      console.error('[QE Analytics] trackLead failed:', err);
    }
  }

  // Track custom events locally AND via GA4
  function trackEvent(eventName, data) {
    try {
      const activities = JSON.parse(localStorage.getItem('qe_activity') || '[]');
      activities.push({
        timestamp: new Date().toISOString(),
        message: `${eventName}: ${JSON.stringify(data)}`
      });
      localStorage.setItem('qe_activity', JSON.stringify(activities.slice(-50)));

      // GA4 custom event
      if (window.gtag) {
        window.gtag('event', eventName, data);
      }
    } catch (err) {
      console.error('[QE Analytics] trackEvent failed:', err);
    }
  }

  // Make available globally (for admin panel and form submissions)
  window.QEAnalytics = {
    trackPageView,
    trackLead,
    trackEvent
  };

  // Auto-track page view (skip admin panel to prevent data changes)
  if (!window.location.pathname.includes('admin.html')) {
    trackPageView();
  }
})();