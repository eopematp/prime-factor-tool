# prime-factor-tool

`prime-factor-tool` is a small Node.js command-line utility for checking primality and listing prime factors and divisors of small integers. It is written in erasable TypeScript and depends only on Node.js built-ins.

## Quick start

Node.js 22 or newer is assumed. Run the CLI directly from the source tree:

```sh
node --experimental-strip-types src/main.ts 97 --factors
```

The package manifest also exposes a start script:

```sh
npm start -- 97 --factors
```

## Example output

For a prime target, the text output is deliberately compact:

```text
$ node --experimental-strip-types src/main.ts 97 --factors
97 is prime.
Prime factors: 97
Divisors: 1, 97
```

Composite values keep the same shape:

```text
$ node --experimental-strip-types src/main.ts 12 --factors
12 is not prime.
Prime factors: 2^2 * 3
Divisors: 1, 2, 3, 4, 6, 12
```

Machine-readable output is available for scripts:

```sh
node --experimental-strip-types src/main.ts 12 --factors --json
```

```json
{"value":12,"prime":false,"factorization":"2^2 * 3","divisors":[1,2,3,4,6,12]}
```

## How it works

Primality is decided by trial division. The implementation handles 2 separately, rejects even numbers, and then checks odd candidates up to the square root of the input.

Factorization repeatedly divides by the smallest possible factor. Repeated factors are grouped into exponent form only when the report is formatted, which keeps the core functions easy to test.

Divisor enumeration walks factor pairs from 1 upward and reverses the upper half of each pair. The result is a sorted list of positive divisors.

## Options

| Option | Meaning |
| --- | --- |
| `--factors` | Print prime factorization and positive divisors |
| `--json` | Emit a single JSON object |
| `-h`, `--help` | Print usage information |

The first positional argument is required and must be a non-negative safe integer. Values below 2 are rejected when factorization or divisor listing is requested.

## Development and tests

Run the test suite with:

```sh
npm test
```

The tests use `node:test` and `node:assert/strict`. They cover small primes, composites, repeated factors, divisor ordering, argument parsing, and JSON rendering.

## Limitations and license

The trial-division approach is appropriate for small integers and instructional use. It is not intended for large inputs, cryptographic work, or performance-sensitive factoring.

Released under the MIT license. See `LICENSE` for the full text.
