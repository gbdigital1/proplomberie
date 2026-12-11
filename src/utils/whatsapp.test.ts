import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppLink,
  sanitizeWhatsAppDigits,
  WHATSAPP_QUICK_REPLIES,
} from './whatsapp.ts';

test('sanitizeWhatsAppDigits strips spaces, plus signs, and punctuation', () => {
  assert.equal(sanitizeWhatsAppDigits('+33 6 00-00.00 00'), '33600000000');
});

test('buildWhatsAppLink creates properly encoded wa.me URL', () => {
  const link = buildWhatsAppLink('+33 6 12 34 56 78', 'Bonjour, je souhaite un devis.');
  assert.equal(
    link,
    'https://wa.me/33612345678?text=Bonjour%2C%20je%20souhaite%20un%20devis.',
  );
});

test('WhatsApp quick replies match the 5 required options', () => {
  assert.equal(WHATSAPP_QUICK_REPLIES.length, 5);
  assert.deepEqual(
    WHATSAPP_QUICK_REPLIES.map((item) => item.label),
    [
      "J'ai une urgence plomberie",
      'Je souhaite un devis',
      'Je cherche un chauffagiste',
      'Je souhaite installer un équipement',
      'Autre demande',
    ],
  );
});
