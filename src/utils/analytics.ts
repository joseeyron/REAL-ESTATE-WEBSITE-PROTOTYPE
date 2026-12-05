import { AnalyticsEventName } from '../types/realEstate';

export interface AnalyticsPayload {
  property_slug?: string;
  property_name?: string;
  location?: string;
  channel?: string;
  mode?: string;
  page_path?: string;
}

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

/**
 * Centralized conversion & marketing event dispatcher.
 * Ready for Google Analytics 4 (gtag), Google Tag Manager (dataLayer),
 * and Meta Pixel (fbq) once production tracking snippets are installed.
 */
export function trackEvent(eventName: AnalyticsEventName, payload: AnalyticsPayload = {}): void {
  if (typeof window === 'undefined') return;

  const enrichedPayload = {
    ...payload,
    page_path: payload.page_path ?? window.location.pathname,
    timestamp: new Date().toISOString(),
  };

  // 1. Google Analytics 4 hook
  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, enrichedPayload);
  }

  // 2. Google Tag Manager dataLayer hook
  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({
      event: eventName,
      ...enrichedPayload,
    });
  }

  // 3. Meta Pixel standard/custom event hook
  if (typeof window.fbq === 'function') {
    const metaStandardMap: Partial<Record<AnalyticsEventName, string>> = {
      property_view: 'ViewContent',
      contact_form_submit: 'Lead',
      schedule_viewing_submit: 'Schedule',
      property_inquiry_click: 'InitiateCheckout',
    };
    const mapped = metaStandardMap[eventName];
    if (mapped) {
      window.fbq('track', mapped, enrichedPayload);
    } else {
      window.fbq('trackCustom', eventName, enrichedPayload);
    }
  }
}
