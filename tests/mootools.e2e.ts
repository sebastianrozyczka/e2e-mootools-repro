import { test } from '@e2e-dev/web';
import { expect } from 'e2e';

for (const page of ['/plain', '/replaced-document', '/mootools']) {
  test(`fill types into the input on ${page}`, async ({ screen }) => {
    await screen.navigate(page);
    // Fails on the other two pages: ACTION_FAILED: the element did not keep keyboard focus (the app moved it)
    await screen.getByLabel('Name').fill('Ada');
    await expect(screen.getByLabel('Name')).toHaveValue('Ada');
  });

  test(`focus moves keyboard focus to the input on ${page}`, async ({ screen }) => {
    await screen.navigate(page);
    // Fails on the other two pages: ACTION_FAILED: the element did not keep keyboard focus (the app moved it)
    await screen.getByLabel('Name').focus();
    await expect(screen.getByLabel('Name')).toBeFocused();
  });

  test(`an XPath locator finds both list items on ${page}`, async ({ screen }) => {
    await screen.navigate(page);
    // Fails on the other two pages: INVALID_LOCATOR: Cannot read properties of null (reading 'evaluate')
    await expect(screen.locator('//li')).toHaveCount(2);
  });
}
