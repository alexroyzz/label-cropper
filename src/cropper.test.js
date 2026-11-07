import test from 'node:test';
import assert from 'node:assert/strict';
import { getManualCropBox } from './cropGeometry.js';

test('calculates crop bounds and clips them to the page', () => {
  assert.deepEqual(
    getManualCropBox({ x: 0.8, y: 0.1, w: 0.4, h: 0.3 }, 200, 100),
    { left: 160, right: 200, top: 90, bottom: 60 },
  );
});

test('rejects empty or invalid crop areas', () => {
  assert.throws(
    () => getManualCropBox({ x: 1, y: 0, w: 0, h: 1 }, 200, 100),
    RangeError,
  );
  assert.throws(
    () => getManualCropBox({ x: 0, y: 0, w: Number.NaN, h: 1 }, 200, 100),
    RangeError,
  );
  assert.throws(
    () => getManualCropBox({ x: 0, y: 0, w: 1, h: 1 }, 0, 100),
    RangeError,
  );
});
