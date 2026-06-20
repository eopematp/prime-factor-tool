import { pathToFileURL } from 'node:url';
import { divisors, formatPrimeFactors, isPrime } from './prime.ts';

export interface CliOptions {
  target: number;
  showFactors: boolean;
  json: boolean;
  help: boolean;
}

export const usage = `Usage: primes <integer> [--factors] [--json]

Check whether a small integer is prime. With --factors, also print
prime factorization and positive divisors.

Options:
  --factors   Show factorization and divisors
  --json      Emit machine-readable JSON
  -h, --help  Show this help text`;

function parseInteger(raw: string): number {
  if (!/^\d+$/.test(raw)) {
    throw new Error('expected a non-negative integer');
  }
  const value = Number(raw);
  if (!Number.isSafeInteger(value)) {
    throw new Error('integer is outside the safe range');
  }
  return value;
}

export function parseArgs(argv: string[]): CliOptions {
  const options: CliOptions = {
    target: 0,
    showFactors: false,
    json: false,
    help: false,
  };
  const positional: string[] = [];

  for (const arg of argv) {
    if (arg === '--factors') {
      options.showFactors = true;
    } else if (arg === '--json') {
      options.json = true;
    } else if (arg === '-h' || arg === '--help') {
      options.help = true;
    } else if (arg.startsWith('-')) {
      throw new Error(`unknown option: ${arg}`);
    } else {
      positional.push(arg);
    }
  }

  if (options.help) {
    return options;
  }
  if (positional.length !== 1) {
    throw new Error('expected exactly one integer argument');
  }
  options.target = parseInteger(positional[0]);
  return options;
}

export function render(options: CliOptions): string {
  if (options.help) {
    return usage;
  }

  const value = options.target;
  const prime = isPrime(value);

  if (options.json) {
    const payload: Record<string, unknown> = { value, prime };
    if (options.showFactors) {
      payload.factorization = formatPrimeFactors(value);
      payload.divisors = divisors(value);
    }
    return JSON.stringify(payload);
  }

  const lines = [`${value} is ${prime ? 'prime' : 'not prime'}.`];
  if (options.showFactors) {
    lines.push(`Prime factors: ${formatPrimeFactors(value)}`);
    lines.push(`Divisors: ${divisors(value).join(', ')}`);
  }
  return lines.join('\n');
}

export function run(argv: string[]): number {
  try {
    const options = parseArgs(argv);
    console.log(render(options));
    return 0;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(`error: ${message}`);
    console.error(usage);
    return 2;
  }
}

const entry = process.argv[1];
if (entry && import.meta.url === pathToFileURL(entry).href) {
  process.exitCode = run(process.argv.slice(2));
}
