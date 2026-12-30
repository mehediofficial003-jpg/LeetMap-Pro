import test from 'node:test';
import assert from 'node:assert/strict';
import { serializeJsonLd } from '../src/utils/json-ld.ts';

test('serializeJsonLd escapes characters that could break out of a script element', () => {
  const value = { name: '</script><script>alert(1)</script> & more' };
  const serialized = serializeJsonLd(value);

  assert.ok(!serialized.includes('</script>'));
  assert.ok(!/[<>&]/.test(serialized));
  assert.deepEqual(JSON.parse(serialized), value);
});

test('serializeJsonLd leaves ordinary values unchanged', () => {
  const value = { '@type': 'WebPage', name: 'Company questions' };

  assert.equal(serializeJsonLd(value), JSON.stringify(value));
});
