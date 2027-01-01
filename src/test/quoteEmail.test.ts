import { afterEach, describe, expect, it, vi } from 'vitest';
import { quoteLinks, sendQuoteRequest } from '@/lib/quoteEmail';

const request = {
  name: 'Sam & Co', business: '', email: 'sam@example.com', phone: '01254 000000',
  services: ['Design', 'Printing'], quantity: '10000', area: 'BB1', message: 'Line one\nLine two',
};
const reply = (status: number, body: unknown) =>
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: status < 400, status, json: async () => body }));

afterEach(() => vi.unstubAllGlobals());

describe('quote requests', () => {
  it('sends the details and resolves only when the service confirms', async () => {
    reply(200, { success: true });
    await sendQuoteRequest(request, 'key');
    const sent = JSON.parse(vi.mocked(fetch).mock.calls[0][1]!.body as string);
    expect(sent).toMatchObject({ access_key: 'key', replyto: 'sam@example.com', 'Services Required': 'Design, Printing' });
  });

  it('fails when the service refuses the request', async () => {
    reply(200, { success: false, message: 'Nope' });
    await expect(sendQuoteRequest(request, 'key')).rejects.toThrow('Nope');
  });

  it('keeps every detail in the backup links', () => {
    const { whatsapp, email } = quoteLinks(request);
    expect(new URL(whatsapp).searchParams.get('text')).toContain('Name: Sam & Co');
    expect(new URL(whatsapp).searchParams.get('text')).toContain('Line one\nLine two');
    expect(new URL(email).searchParams.get('body')).toContain('Contact Number: 01254 000000');
  });
});
