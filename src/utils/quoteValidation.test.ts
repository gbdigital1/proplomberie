import test from 'node:test';
import assert from 'node:assert/strict';
import { isValidPhone, validateQuoteInput } from './quoteValidation.ts';

test('isValidPhone accepts French and international formats', () => {
  assert.equal(isValidPhone('06 12 34 56 78'), true);
  assert.equal(isValidPhone('+33 1 80 00 00 00'), true);
  assert.equal(isValidPhone('0612345678'), true);
  assert.equal(isValidPhone('12345'), false);
  assert.equal(isValidPhone('abcde12345'), false);
});

test('validateQuoteInput rejects empty or malformed input with field errors', () => {
  const result = validateQuoteInput({
    fullName: 'A',
    phone: '123',
    email: 'invalid-email',
    serviceType: 'Inconnu',
    city: '',
    description: 'Court',
  });

  assert.equal(result.valid, false);
  assert.ok(result.errors.fullName);
  assert.ok(result.errors.phone);
  assert.ok(result.errors.email);
  assert.ok(result.errors.serviceType);
  assert.ok(result.errors.city);
  assert.ok(result.errors.description);
});

test('validateQuoteInput sanitizes and accepts valid quote payload', () => {
  const result = validateQuoteInput({
    fullName: '  Camille   Laurent  ',
    phone: '06 45 78 90 12',
    email: 'Camille.Laurent@Exemple.FR ',
    serviceType: 'Chauffage',
    city: '  Lyon ',
    description: 'Remplacement de chaudière gaz murale dans un appartement T3.',
  });

  assert.equal(result.valid, true);
  assert.deepEqual(result.errors, {});
  assert.equal(result.sanitized.fullName, 'Camille Laurent');
  assert.equal(result.sanitized.email, 'camille.laurent@exemple.fr');
  assert.equal(result.sanitized.city, 'Lyon');
});
