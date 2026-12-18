# e2e MooTools repro

Reproduces how the [e2e](https://github.com/e2e-inc/e2e) Chromium engine (CDP, nightly) fails `fill`, `focus` and XPath locators on a page that replaces `window.Document`, as MooTools does.

Issue: [e2e-inc/e2e#3417](https://github.com/e2e-inc/e2e/issues/3417)

```bash
npm install
npm test
```

`server.ts` serves one page three ways: `/plain`; `/replaced-document`, with only `window.Document = function Document() {};`; and `/mootools`, with MooTools 1.6.0 from `vendor/`. `tests/mootools.e2e.ts` runs three steps on each.

| Step | `/plain` | `/replaced-document`, `/mootools` |
| --- | --- | --- |
| `fill('Ada')` | passes | `ACTION_FAILED: the element did not keep keyboard focus (the app moved it)` |
| `focus()` | passes | the same |
| `locator('//li')` | passes | `INVALID_LOCATOR: Cannot read properties of null (reading 'evaluate')` |

Expected: 9 passed. Actual:

```text
   ✓ |chromium| tests/mootools.e2e.ts > fill types into the input on /plain
   ✓ |chromium| tests/mootools.e2e.ts > focus moves keyboard focus to the input on /plain
   ✓ |chromium| tests/mootools.e2e.ts > an XPath locator finds both list items on /plain
   × |chromium| tests/mootools.e2e.ts > fill types into the input on /replaced-document
   × |chromium| tests/mootools.e2e.ts > focus moves keyboard focus to the input on /replaced-document
   × |chromium| tests/mootools.e2e.ts > an XPath locator finds both list items on /replaced-document
   × |chromium| tests/mootools.e2e.ts > fill types into the input on /mootools
   × |chromium| tests/mootools.e2e.ts > focus moves keyboard focus to the input on /mootools
   × |chromium| tests/mootools.e2e.ts > an XPath locator finds both list items on /mootools

ACTION_FAILED: the element did not keep keyboard focus (the app moved it), so the input would reach another element: getByLabel("Name")
ACTION_FAILED: the element did not keep keyboard focus (the app moved it), so the input would reach another element: getByLabel("Name")
INVALID_LOCATOR: "//li" is not a selector the page can read: Cannot read properties of null (reading 'evaluate')
ACTION_FAILED: the element did not keep keyboard focus (the app moved it), so the input would reach another element: getByLabel("Name")
ACTION_FAILED: the element did not keep keyboard focus (the app moved it), so the input would reach another element: getByLabel("Name")
INVALID_LOCATOR: "//li" is not a selector the page can read: Cannot read properties of null (reading 'evaluate')

      Tests  6 failed | 3 passed (9)
```

Checked with e2e 0.27.0-nightly-20261218142821 and @e2e-dev/web 0.18.0-nightly-20261218142821 on Node 26, Chromium 160. e2e 0.26.1 (Playwright Chromium) passes the same steps. Its API is older (`browser.goto`, `browser.locator`), so this repository pins the nightly.
