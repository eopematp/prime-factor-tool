import test from 'node:test';
import assert from 'node:assert/strict';
import { divisors, factorPowers, formatPrimeFactors, isPrime, primeFactors } from '../src/prime.ts';
import { parseArgs, render } from '../src/main.ts';

test('isPrime recognizes small primes and composites', () => {
  for (const value of [2, 3, 5, 7, 97]) {
    assert.equal(isPrime(value), true);
  }
  for (const value of [-1, 0, 1, 4, 9, 100]) {
    assert.equal(isPrime(value), false);
  }
});

test('primeFactors preserves multiplicity', () => {
  assert.deepEqual(primeFactors(12), [2, 2, 3]);
  assert.deepEqual(primeFactors(97), [97]);
  assert.deepEqual(primeFactors(360), [2, 2, 2, 3, 3, 5]);
});

test('factorPowers groups repeated factors', () => {
  assert.deepEqual(factorPowers(360), [
    { factor: 2, power: 3 },
    { factor: 3, power: 2 },
    { factor: 5, power: 1 },
  ]);
});

test('divisors returns sorted positive divisors', () => {
  assert.deepEqual(divisors(12), [1, 2, 3, 4, 6, 12]);
  assert.deepEqual(divisors(97), [1, 97]);
});

test('formatPrimeFactors uses exponent notation', () => {
  assert.equal(formatPrimeFactors(12), '2^2 * 3');
  assert.equal(formatPrimeFactors(97), '97');
});

test('parseArgs reads the target and flags', () => {
  const options = parseArgs(['97', '--factors']);
  assert.equal(options.target, 97);
  assert.equal(options.showFactors, true);
  assert.equal(options.json, false);
});

test('parseArgs rejects unknown options', () => {
  assert.throws(() => parseArgs(['97', '--bogus']), /unknown option/);
});

test('render emits JSON for factor requests', () => {
  const text = render({ target: 12, showFactors: true, json: true, help: false });
  assert.deepEqual(JSON.parse(text), {
    value: 12,
    prime: false,
    factorization: '2^2 * 3',
    divisors: [1, 2, 3, 4, 6, 12],
  });
});
