import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import type { Request, Response } from 'express';
import { validate } from '../src/middleware/validation';
import { updateProfileSchema } from '../src/validators/profileValidator';

test('only validated profile fields reach the handler', () => {
  const request = {
    body: { city: 'Delhi', extra: 'ignored' },
    params: { id: '7' },
    query: { lang: 'en' },
  } as unknown as Request;
  let calls = 0;
  validate(updateProfileSchema)(request, {} as Response, () => {
    calls++;
    assert.deepEqual(request.body, { city: 'Delhi' });
    assert.deepEqual(request.params, { id: '7' });
    assert.deepEqual(request.query, { lang: 'en' });
  });
  assert.equal(calls, 1);
});

test('invalid profile input raises a shared validation error before next', () => {
  const request = { body: { city: 42 } } as unknown as Request;
  assert.throws(
    () => validate(updateProfileSchema)(request, {} as Response, () => assert.fail('unexpected next')),
    { code: 'VALIDATION_ERROR', statusCode: 400 },
  );
});
