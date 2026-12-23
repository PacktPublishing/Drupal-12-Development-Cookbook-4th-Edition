# Chapter 15 — Testing Your Drupal Site

Code for this chapter is a single custom module plus PHPUnit configuration and
Playwright end-to-end specs, rather than the per-recipe `mymodule/` layout — the
`chapter15` module is built up across recipes 2–4 and its tests are run together.

## Layout

```
chp15/
  phpunit.xml                          # copied from core's phpunit.xml.dist, edited per Recipe 1
  playwright.config.ts                 # Playwright config (Chromium/Firefox/WebKit) — Recipe 5
  web/modules/custom/chapter15/
    chapter15.info.yml
    src/CamelCase.php                   # snake_case -> camelCase utility (Recipe 2)
    src/Plugin/Field/FieldFormatter/
      CamelCaseFormatter.php            # field formatter using CamelCase (Recipe 3)
    tests/src/Unit/CamelCaseTest.php            # unit test (Recipe 2)
    tests/src/Kernel/CamelCaseFormatterTest.php # kernel test (Recipe 3)
    tests/src/Functional/CamelCaseFormatterDisplayTest.php  # functional test (Recipe 4)
  tests/playwright/
    camelcase-formatter.spec.ts
    drupal-login.spec.ts
    content-listing.spec.ts             # beforeEach login hook + selectOption() filter (There's more)
    auth.setup.ts                       # reusable authenticated-state setup (There's more)
  playwright.auth.config.ts             # config that logs in once and reuses the session (There's more)
  .github/workflows/
    playwright.yml                      # CI workflow: install browsers, run suite, upload report
```

## Running the tests

Copy `phpunit.xml` to your project root and the `chapter15` module into
`web/modules/custom/`, then:

```bash
ddev exec vendor/bin/phpunit --testsuite unit
ddev exec vendor/bin/phpunit --testsuite kernel
ddev exec vendor/bin/phpunit --testsuite functional
```

For the Playwright specs, copy `playwright.config.ts` and `tests/playwright/`
into your project and install Playwright. Set the credentials of a dedicated test
account that can create pages and open the content overview, then run:

```bash
export DRUPAL_BASE_URL=https://your-site.ddev.site
export DRUPAL_TEST_USERNAME=playwright
export DRUPAL_TEST_PASSWORD='your-test-password'
npx playwright test --reporter=list
```

To log in once and reuse the session, also copy `playwright.auth.config.ts` and
`.gitignore`, then run `npx playwright test --config=playwright.auth.config.ts`.

The GitHub Actions workflow reads the same three values from repository secrets.

The PHPUnit suites were run against Drupal 12.0.0 with PHP 8.5 and
PHPUnit 12.5.48 (`drupal/core-dev:^12`, which resolves without `@beta` now that
12.0.0 is stable; 9 tests, 33 assertions across the unit, kernel and functional
suites, all passing). The dist install of `drupal/core` still omits
`web/core/tests`, so run `composer reinstall drupal/core --prefer-source` first.
The five Playwright tests also passed in Chromium, Firefox, and WebKit
(Playwright 1.66) on Drupal 12. Because Standard no longer
creates a Basic page type, create a `page` content type, add the
`field_chapter15_test` string field with the Camel case formatter, and a
published node titled "Test Page" first (the specs rely on them).
