// Quote requests are emailed to the business through Web3Forms (https://web3forms.com), since the site has no server.
// The access key only lets a form email this inbox, so Web3Forms documents it as safe to publish.
// If sending fails, the form offers the same details as a ready-written WhatsApp message or email.
export const QUOTE_EMAIL = 'info@ajdistribution.co.uk';
const WHATSAPP_NUMBER = '447429477541';
const ACCESS_KEY: string = '135bac88-ca52-4321-9de0-3c850577ebb4';
const ENDPOINT = 'https://api.web3forms.com/submit';

export interface QuoteRequest {
  name: string;
  business: string;
  email: string;
  phone: string;
  services: string[];
  quantity: string;
  area: string;
  message: string;
}

const subjectFor = (q: QuoteRequest) => `New quote request — ${q.business || q.name}`;

const detailsFor = (q: QuoteRequest): Record<string, string> => ({
  Name: q.name,
  'Business Name': q.business || 'Not provided',
  Email: q.email,
  'Contact Number': q.phone,
  'Services Required': q.services.join(', ') || 'Not specified',
  Quantity: q.quantity || 'Not specified',
  'Delivery Areas / Postcodes': q.area || 'Not specified',
  'Campaign Details': q.message,
});

/** Links that open WhatsApp or the visitor's email app with the whole request already written. */
export function quoteLinks(q: QuoteRequest): { whatsapp: string; email: string } {
  const text = Object.entries(detailsFor(q)).map(([label, value]) => `${label}: ${value}`).join('\n');
  return {
    whatsapp: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Quote request\n\n${text}`)}`,
    email: `mailto:${QUOTE_EMAIL}?subject=${encodeURIComponent(subjectFor(q))}&body=${encodeURIComponent(text)}`,
  };
}

export async function sendQuoteRequest(q: QuoteRequest, accessKey = ACCESS_KEY): Promise<void> {
  if (!accessKey) throw new Error('No Web3Forms access key set');
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      access_key: accessKey,
      subject: subjectFor(q),
      from_name: 'A&J website',
      replyto: q.email,
      ...detailsFor(q),
    }),
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok || body.success !== true) {
    throw new Error(body.body?.message || body.message || `Request failed (${res.status})`);
  }
}
