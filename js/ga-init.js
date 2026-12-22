// Google Analytics 4 bootstrap (CSP-safe external script).
// Replace GA_MEASUREMENT_ID with your real GA4 ID (e.g., 'G-XXXXXXXXXX') to activate tracking.
const GA_MEASUREMENT_ID = '';

if (GA_MEASUREMENT_ID && /^G-[A-Z0-9]{6,}$/.test(GA_MEASUREMENT_ID)) {
  const s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA_MEASUREMENT_ID);
  document.head.appendChild(s);

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag('js', new Date());
  gtag('config', GA_MEASUREMENT_ID, { anonymize_ip: true });
}
