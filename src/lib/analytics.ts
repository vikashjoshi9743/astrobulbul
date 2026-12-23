type AnalyticsParams = Record<string, string | number | boolean | undefined>;

function getAnalyticsWindow() {
  return window as Window & {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: Record<string, unknown>[];
  };
}

/** Sends a custom event to both GA4 (gtag) and GTM (dataLayer). */
export function trackEvent(eventName: string, params: AnalyticsParams = {}) {
  if (typeof window === 'undefined') return;
  const win = getAnalyticsWindow();

  if (typeof win.gtag === 'function') {
    win.gtag('event', eventName, params);
  }
  if (Array.isArray(win.dataLayer)) {
    win.dataLayer.push({ event: eventName, ...params });
  }
}

/**
 * Attaches a single delegated click listener to track key business conversions
 * across all pages: WhatsApp clicks, service category clicks, and booking starts.
 */
export function initGlobalTracking(): () => void {
  if (typeof document === 'undefined') return () => {};

  const handleClick = (e: MouseEvent) => {
    const target = e.target as HTMLElement | null;
    const anchor = target?.closest('a') as HTMLAnchorElement | null;
    if (!anchor) return;

    const href = anchor.getAttribute('href') || '';
    const pagePath = window.location.pathname;
    const label = (anchor.textContent || '').trim().slice(0, 80);

    if (href.includes('wa.me/')) {
      trackEvent('whatsapp_click', {
        page_path: pagePath,
        link_text: label || 'WhatsApp',
      });
    } else if (href.includes('/services?category=')) {
      trackEvent('service_click', {
        page_path: pagePath,
        target_path: href,
        link_text: label,
      });
    } else if (href.startsWith('/booking')) {
      trackEvent('booking_start', {
        page_path: pagePath,
        link_text: label || 'Book Appointment',
      });
    }
  };

  document.addEventListener('click', handleClick);
  return () => document.removeEventListener('click', handleClick);
}

