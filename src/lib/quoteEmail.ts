// Quote requests are emailed to the business through FormSubmit (https://formsubmit.co), since the site has no server.
// The first submission makes FormSubmit send a one-time activation email to this inbox; requests arrive after it is confirmed.
export const QUOTE_EMAIL = 'info@ajdistribution.co.uk';
const ENDPOINT = `https://formsubmit.co/ajax/${QUOTE_EMAIL}`;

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

export async function sendQuoteRequest(q: QuoteRequest): Promise<void> {
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      _subject: `New quote request — ${q.business || q.name}`,
      _template: 'table',
      _replyto: q.email,
      Name: q.name,
      'Business Name': q.business || 'Not provided',
      Email: q.email,
      'Contact Number': q.phone,
      'Services Required': q.services.join(', ') || 'Not specified',
      Quantity: q.quantity || 'Not specified',
      'Delivery Areas / Postcodes': q.area || 'Not specified',
      'Campaign Details': q.message,
    }),
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok || String(body.success) === 'false') {
    throw new Error(body.message || `Request failed (${res.status})`);
  }
}
