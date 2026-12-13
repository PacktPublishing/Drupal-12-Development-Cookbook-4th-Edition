# Chapter 5 — AI-Powered Drupal Development

Reference code for the two recipes in this chapter that produce uploadable files. All content is reproduced exactly as printed in the chapter manuscript. The other three recipes (Installing and configuring the Drupal AI module; Adding AI suggestions to the content authoring experience; Embedding AI tools in the CKEditor 5 toolbar) are UI/configuration walkthroughs with no code files to reproduce.

## Recipe 4 — Calling the Drupal AI API from custom code

A complete custom module, `ai_tldr`, that adds a block summarizing the current node into a one-sentence "TL;DR" via the Drupal AI API.

- `recipe4/ai_tldr/ai_tldr.info.yml` — module info file (`core_version_requirement: ^12`, dependencies on `drupal:ai` and `drupal:node`)
- `recipe4/ai_tldr/src/Plugin/Block/AiTldrBlock.php` — the `AiTldrBlock` block plugin using the `#[Block]` attribute, `#[Autowire]` constructor injection of the `ai.provider` service, and a `build()` method that calls `ChatInput`/`ChatMessage` and the provider's `chat()` method

Install location on a real site: `web/modules/custom/ai_tldr/`.

## Recipe 5 — Setting up your Drupal project for AI coding agents

Project-root context and config files that help AI coding agents produce accurate Drupal 12 code, plus a validation script.

- `recipe5/CLAUDE.md` — Claude Code project context file (printed in full)
- `recipe5/AGENTS.md` — cross-tool AI agent instructions (printed in full)
- `recipe5/scripts/validate.sh` — PHPCS + PHPStan validation script (printed in full; run `chmod +x scripts/validate.sh` to make it executable)
- `recipe5/phpstan.neon` — minimal PHPStan configuration at level 5 (printed in full)

### Not reproduced (only mentioned, not printed in full)

- `.cursorrules` (for Cursor) — the chapter only says to "create a `.cursorrules` file in the project root with similar content" to `CLAUDE.md`; no full contents are printed, so no file is included here.
- `.github/copilot-instructions.md` (for GitHub Copilot) — likewise only mentioned as having "similar content"; the chapter states "only the filename and exact format differ." No full contents are printed, so no file is included here.

## Drupal 12 testing notes

- Re-tested on Drupal 12.0.0 (PHP 8.5, Drush 15.0.0-rc1 through `ddev dr`).
- `drupal/ai` now has a Drupal 12-compatible release: `1.6.0-beta1` (`drupal/core ^11.4 || ^12`). It is a beta, so on a project with `minimum-stability: stable` use `ddev composer require 'drupal/ai:^1.6@beta' drupal/key`. `drupal/key` 1.23.0 supports `^10.3 || ^11 || ^12`. The AI module pulls in `drupal/ai_ckeditor` (1.5.0-beta6) and `drupal/ai_content_suggestions` (1.5.3) as dependencies.
- `drupal/ai_provider_openrouter` (latest 1.1.10) still requires `drupal/core ^10.5 || ^11.2`, so it cannot be installed on Drupal 12 yet, and `ddev dr en ai,ai_provider_openrouter,key --yes` fails with "could not be found as a module". `ddev dr en ai,key --yes` works.
- `ddev dr en ai_tldr --yes` installs cleanly (the November `Class "ai_requirements" does not exist` error is gone).
- `ai_tldr` (`core_version_requirement: ^12`) was tested with the AI module's `EchoAI` test provider (`ai_test`, copied out of `ai/tests/modules`) as the default chat provider: the block returns the echoed summary in an `item_list`; with no default provider it shows "No default chat provider configured."
