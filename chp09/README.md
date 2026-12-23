# Chapter 9 -- Creating Forms with the Form API (`chp09/`)

Each `recipeN/mymodule` folder is the state of the `mymodule` module at the end of recipe N. Copy one into `web/modules/custom/` and enable it with `ddev dr en mymodule`, then `ddev dr cr` (Drush 15 adds its commands to core's `dr`). Tested against Drupal 12.0.0 (Drush 15.0.0-rc1) and PHP 8.5.

From recipe 2 on, `CompanyForm` checks the minimum length of the company name in `validateForm()`, because the Form API does not enforce `#minlength`.

| Recipe | Routes |
|--------|--------|
| 1-2 | `/admin/config/company` |
| 3 | adds `/conditional-form` |
| 4 | adds `/counter-form` |
| 5 | adds the OOP `#[Hook]` alter of `/admin/config/system/site-information` |
