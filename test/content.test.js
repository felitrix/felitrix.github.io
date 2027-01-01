import assert from 'node:assert/strict';
import { test } from 'node:test';
import en from '../src/content/en.js';
import pt from '../src/content/pt.js';

// mesmas chaves e mesmo tamanho de lista nos dois idiomas
const forma = (v) =>
  Array.isArray(v) ? v.map(forma)
  : typeof v === 'object' ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, forma(v[k])]))
  : typeof v;

test('pt e en têm o mesmo formato', () => assert.deepEqual(forma(en), forma(pt)));
