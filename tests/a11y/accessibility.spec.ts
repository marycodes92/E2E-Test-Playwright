import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '../../src/fixtures/test';
import baseline from './baseline.json';

/**
 * ParaBank already has accessibility violations, so each page is compared with a
 * recorded baseline: existing issues are tracked, new ones fail the build.
 */
const pages = [
  { name: 'home', path: 'index.htm' },
  { name: 'register', path: 'register.htm' },
  { name: 'forgotten login', path: 'lookup.htm' },
] as const;

test.describe('Accessibility (WCAG 2.1 A/AA)', () => {
  for (const { name, path } of pages) {
    test(`${name} page has no new violations`, async ({ page }, testInfo) => {
      await page.goto(path);

      const { violations } = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze();

      await testInfo.attach('axe-violations.json', {
        body: JSON.stringify(violations, null, 2),
        contentType: 'application/json',
      });
      const known: string[] = baseline[path];
      const unexpected = violations.map((v) => v.id).filter((id) => !known.includes(id));
      expect(unexpected).toEqual([]);
    });
  }
});
