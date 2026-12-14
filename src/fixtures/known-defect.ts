import { test } from '@playwright/test';

/**
 * Marks the assertions that follow as expected to fail because of a logged defect
 * (docs/BUG-REPORTS.md).
 *
 * Call it after the arrange and act steps, directly before the assertion, so that
 * a broken environment or setup step still fails the run. When the product is
 * fixed the test "unexpectedly passes", which fails the run and prompts us to
 * remove the marker.
 */
export function knownDefect(id: string, summary: string) {
  test.info().annotations.push({ type: 'defect', description: `${id}: ${summary}` });
  test.fail(true, `${id}: ${summary}`);
}
