import { expect } from 'vitest';
import { createLogger } from '../src/index.js';

/** A logger that records parsed JSON lines instead of writing to stdout. */
export function capture() {
  // biome-ignore lint/suspicious/noExplicitAny: parsed log lines are asserted field by field
  const lines: Record<string, any>[] = [];
  const log = createLogger('test', {
    level: 'debug',
    destination: { write: (line: string) => lines.push(JSON.parse(line)) },
  });
  return { log, lines };
}

// Vector owns and routes by these keys; app events must never set them.
const vectorKeys = [
  'app',
  'host',
  'environment',
  'pr',
  'container',
  'container_name',
  'stream',
  'timestamp',
];

/** Asserts no line carries a key Vector sets itself. */
export function expectNoVectorKeys(lines: Record<string, unknown>[]) {
  expect(lines.length).toBeGreaterThan(0);
  for (const line of lines) for (const key of vectorKeys) expect(line).not.toHaveProperty(key);
}
