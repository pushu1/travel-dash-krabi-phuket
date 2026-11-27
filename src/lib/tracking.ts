declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
  }
}

const STORAGE_KEY = 'td_krabi_converted_leads';
const firedLeadIds = new Set<string>();

export interface ConversionPayload {
  leadId: string;
  value?: number;
  departureDate?: string;
  travellingWith?: string;
  source?: string;
}

function hasAlreadyConverted(leadId: string): boolean {
  if (!leadId) return false;
  if (firedLeadIds.has(leadId)) return true;
  if (typeof window !== 'undefined') {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      if (raw) {
        const list = JSON.parse(raw) as string[];
        if (Array.isArray(list) && list.includes(leadId)) {
          firedLeadIds.add(leadId);
          return true;
        }
      }
    } catch {
      // Ignore storage read errors
    }
  }
  return false;
}

function markConverted(leadId: string): void {
  if (!leadId) return;
  firedLeadIds.add(leadId);
  if (typeof window !== 'undefined') {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      const existing = raw ? (JSON.parse(raw) as string[]) : [];
      const updated = Array.isArray(existing)
        ? Array.from(new Set([...existing, leadId]))
        : [leadId];
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage write errors
    }
  }
}

/**
 * Fires Google Ads / GA4 conversion tracking strictly after a successful
 * backend enquiry submission, with per-leadId deduplication to avoid duplicates.
 */
export function trackLeadConversion(payload: ConversionPayload): boolean {
  if (typeof window === 'undefined') return false;
  const { leadId, value = 202000, departureDate, travellingWith, source } = payload;

  if (!leadId || hasAlreadyConverted(leadId)) {
    return false;
  }

  markConverted(leadId);

  const adsId = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID;
  const conversionLabel = process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL;

  // Push structured dataLayer event for GTM / GA4
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: 'krabi_phuket_lead_submit',
    lead_id: leadId,
    package_name: 'Krabi + Phuket 4N/5D',
    currency: 'INR',
    value,
    departure_date: departureDate || '',
    travelling_with: travellingWith || '',
    lead_source: source || 'Landing Page Form',
  });

  // Fire Google Ads gtag conversion if configured
  if (typeof window.gtag === 'function') {
    if (adsId && conversionLabel) {
      window.gtag('event', 'conversion', {
        send_to: `${adsId}/${conversionLabel}`,
        value,
        currency: 'INR',
        transaction_id: leadId,
      });
    } else if (adsId) {
      window.gtag('event', 'generate_lead', {
        send_to: adsId,
        value,
        currency: 'INR',
        transaction_id: leadId,
      });
    }
  }

  return true;
}
