---
title: Changelog
description: Release history and version changes
category: Project
type: Reference
audience: Users, Developers
date: 2025-12-01
---

# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Changed

- Placeholder for upcoming changes

## [1.0.1] - 2026-12-17

### Added

- Committed `package-lock.json` so CI installs are reproducible (`.gitignore` no longer excludes lockfiles).
- Declared `react`/`react-dom` 18 and `@playwright/test` as devDependencies to satisfy peer requirements, and `@wordpress/block-library` for the Sass block-style imports.

### Changed

- Renamed the ESLint config to `.eslintrc.js` and referenced the WordPress plugin configs as `plugin:@wordpress/eslint-plugin/...` so linting actually uses the project config; aligned the e2e override with the shared formatting rules and enabled Jest globals for test helpers.
- Updated GitHub Actions workflows to Node.js 24 (matching `.nvmrc`) and removed the unused `wp-version` matrix dimension.

### Fixed

- Fixed webpack Sass imports of WordPress block styles (`~` specifiers and missing package).
- Replaced unresolved `{{theme_slug}}` mustache placeholders in `src/js/theme.js`, `src/js/editor.js` and `tests/test-theme-setup.php`.
- Fixed unescaped quotes and duplicate object keys in `scripts/generate-theme.js` and `scripts/test-placeholders.js`, and a broken URL-key map that caused Babel parse errors.
- Restored YAML validity of `.github/workflows/ci.yml` (truncated artifact step) and `agent-workflow.yml` (duplicate `on:` key).
- Added the `json-summary` coverage reporter so the JS coverage gate in `code-quality.yml` can read its input, and pointed it at existing npm scripts.

### Removed

- Removed `.github/workflows/deploy.yml`: invalid YAML (never ran), unreplaced `{{github_org}}`/`{{ theme_slug }}` mustache, a WordPress *plugin* deploy action in a theme repo, and duplicate of `deploy-wporg.yml`.

## [1.0.0] - 2025-12-11

### Added

- Initial theme scaffold with mustache templates
- Full Site Editing support
- Block patterns and template parts
- Style variations (dark mode)
- Modern build pipeline with Webpack
- Automated testing (PHP, JS, CSS, E2E)
- CI/CD workflows
- GitHub Copilot integration
- Security headers and best practices
- JSON Schema validation for theme configuration files
- Theme configuration template file (`theme-config.template.json`)
- VS Code JSON schema integration for autocomplete and validation
- Schema relationship documentation in `config-schema.js`
- Configuration template usage guide in documentation
- Sidebar template part and blog-with-sidebar template for layout flexibility
- Husky pre-commit workflow to run linting and testing automatically
- Release automation/reporting assets to support the new agent workflows

### Changed

- Enhanced `scripts/generate-theme.js` with JSON Schema validation
- Improved URL sanitization to prevent false positives on valid URLs
- Updated `.gitignore` to exclude user config files while preserving template

### Deprecated

- N/A

### Removed

- N/A
- Converted templates and parts to a pattern-based architecture
- Modernized theme generation with validation, documentation improvements, and repo cleanup
- Brought styles and theme setup in line with WordPress 6.9 requirements
- Reorganized documentation into `docs/` and consolidated governance/instruction files

### Fixed

- Fixed URL validation in `sanitizeInput()` to properly handle https:// URLs
- Restored AI tool configuration files under `.github/` and tightened `.distignore` to exclude dev artifacts
- Stabilized tests and JavaScript utilities while refining configuration defaults

### Documentation

- Added security headers
- Implemented proper escaping and sanitization
- Added JSON Schema validation for configuration files
- Added DEVELOPMENT guide, generator system documentation, and README coverage across project folders
- Applied consistent frontmatter to `.github` docs to standardize metadata

[Unreleased]: https://github.com/lightspeedwp/block-theme-scaffold/compare/v1.0.0...HEAD
[1.0.0]: https://github.com/lightspeedwp/block-theme-scaffold/releases/tag/v1.0.0
