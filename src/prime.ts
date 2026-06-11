export interface FactorPower {
  factor: number;
  power: number;
}

export function assertCandidate(value: number): void {
  if (!Number.isSafeInteger(value)) {
    throw new TypeError('value must be a safe integer');
  }
  if (value < 2) {
    throw new RangeError('value must be at least 2');
  }
}

export function isPrime(value: number): boolean {
  if (!Number.isSafeInteger(value) || value < 2) {
    return false;
  }
  if (value === 2) {
    return true;
  }
  if (value % 2 === 0) {
    return false;
  }
  for (let divisor = 3; divisor * divisor <= value; divisor += 2) {
    if (value % divisor === 0) {
      return false;
    }
  }
  return true;
}

export function primeFactors(value: number): number[] {
  assertCandidate(value);
  const factors: number[] = [];
  let remaining = value;

  for (let divisor = 2; divisor * divisor <= remaining; divisor += divisor === 2 ? 1 : 2) {
    while (remaining % divisor === 0) {
      factors.push(divisor);
      remaining /= divisor;
    }
  }

  if (remaining > 1) {
    factors.push(remaining);
  }
  return factors;
}

export function factorPowers(value: number): FactorPower[] {
  const factors = primeFactors(value);
  const result: FactorPower[] = [];

  for (const factor of factors) {
    const last = result[result.length - 1];
    if (last && last.factor === factor) {
      last.power += 1;
    } else {
      result.push({ factor, power: 1 });
    }
  }

  return result;
}

export function formatPrimeFactors(value: number): string {
  return factorPowers(value)
    .map(({ factor, power }) => (power === 1 ? String(factor) : `${factor}^${power}`))
    .join(' * ');
}

export function divisors(value: number): number[] {
  assertCandidate(value);
  const lower: number[] = [];
  const upper: number[] = [];

  for (let divisor = 1; divisor * divisor <= value; divisor += 1) {
    if (value % divisor !== 0) {
      continue;
    }
    lower.push(divisor);
    if (divisor * divisor !== value) {
      upper.push(value / divisor);
    }
  }

  upper.reverse();
  return lower.concat(upper);
}
