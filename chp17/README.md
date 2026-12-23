# Chapter 17 — Creating Drupal Recipes

The artifacts for this chapter are **Drupal Recipes** (a `recipe.yml` plus a
`config/` directory), not modules — so each folder here is a ready-to-apply
recipe rather than the `mymodule/` layout used by the other chapters.

## Layout

| Folder | Recipe | Chapter recipe |
| ------ | ------ | -------------- |
| `recipe2/my_blog` | Blog content type, Tags field, listing view, permissions | Creating your first Drupal Recipe |
| `recipe3/my_events` | Events content type with a date field | Composing Recipes together |
| `recipe3/my_seo` | Installs a curated set of SEO modules | Composing Recipes together |
| `recipe3/company_website` | Composes `my_blog` + `my_events` + `my_seo` | Composing Recipes together |
| `recipe4/my_site_setup` | Uses the `input` key to prompt for site name and email | Distributing and applying Recipes with Composer |
| `recipe5/my_portfolio` | Portfolio content type, its category vocabulary, and `grantPermissions` / `simpleConfigUpdate` config actions | Converting existing configuration to a Recipe |

## Applying a recipe

Copy a recipe folder into your site's `web/recipes/` directory and apply it with
the `recipe` command. The recipe path is resolved relative to Drupal's docroot (the `web`
directory), which is where `ddev dr` runs:

```bash
cp -r recipe2/my_blog /path/to/site/web/recipes/
ddev dr recipe recipes/my_blog
ddev dr cr
```

`recipe` (an alias of `recipe:apply`) is part of Drupal core's `dr`, so it works even without Drush installed.

`recipe3/company_website` composes the other recipes, so `my_blog`, `my_events`,
and `my_seo` must sit alongside it in `web/recipes/`. Apply a composed recipe on
a site that does not already have the sub-recipes' configuration, or clear that
configuration first — re-applying a recipe whose `config/` objects already exist
stops with an *exists already and does not match* error.

`recipe4/my_site_setup` takes inputs. Pass them on the command line as
`--input=my_site_setup.site_name='Acme Co' --input=my_site_setup.site_mail=hi@acme.test`
(`vendor/bin/dr recipe`) or answer the prompts.

## Drupal 12 notes

- Standard no longer ships a Body field, the Toolbar module, or the Article and
  Basic page recipes. These recipes do not depend on any of them, but blog,
  event, and portfolio posts have no body text unless you add a Body field.
- `company_website` no longer installs `admin_toolbar`/`admin_toolbar_search` or
  grants `access toolbar` (the permission was removed with the Toolbar module;
  applying it only logs a "Non-existent permission(s)" error).
- `recipe5/my_portfolio` ships the category vocabulary, the category and
  image fields, and the form and view displays that the chapter describes (without a Body field).
- `recipe3/my_seo` (and therefore `company_website`) needs `pathauto`,
  `metatag`, `redirect`, and `simple_sitemap` (plus their `ctools` and `token`
  dependencies). On Drupal 12.0.0, `pathauto` 1.16, `metatag` 2.2, `ctools` 4.1,
  and `token` 1.18 have stable releases that install, but `redirect` and
  `simple_sitemap` only have development releases that declare Drupal 12
  support (`^1.0@dev` and `^5.0@dev`). Run `composer require
  drupal/pathauto drupal/metatag drupal/redirect drupal/simple_sitemap` on a
  project with `minimum-stability` set to `dev` (and `prefer-stable` true);
  otherwise Composer cannot resolve `redirect` and `simple_sitemap`. Without the
  modules in the codebase, both recipes fail at apply time with *"... is not a
  known module or theme"*.
- `config` actions on config entities (for example `views.view.*`) must use
  `setProperties`; `simpleConfigUpdate` is only for simple configuration such as
  `system.site`.

All recipes, including `my_seo` and `company_website` with the contrib modules
above, were applied and verified on Drupal 12.0.0 with Drush 15.0.0-rc1 (core
`dr recipe`; the book uses Drush 15, which runs through `dr`).
