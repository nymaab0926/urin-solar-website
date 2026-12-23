import test from 'node:test';
import assert from 'node:assert/strict';
import { catalog, packages } from '../src/catalog.mjs';
import { specs } from '../src/specs.mjs';

test('every spec belongs to a real catalog item and is complete', () => {
  const ids = new Set(
    [...catalog, ...packages.flatMap((p) => p.components.map((c) => c.item))].map((p) => p.id),
  );
  for (const [id, spec] of Object.entries(specs)) {
    assert(ids.has(id), id);
    assert.equal(typeof spec.confirmed, 'boolean', id);
    assert(spec.model && spec.source && spec.rows.length, id);
    for (const row of spec.rows) assert.equal(row.filter(Boolean).length, 2, id);
  }
});
