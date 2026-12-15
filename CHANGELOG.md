# Changelog

All notable changes to this project are documented here.
This project follows [Semantic Versioning](https://semver.org/).

## [1.0.0] — 2026-12-14

First public release.

### Added
- Single-file GitHub repo thumbnail generator (`index.html`, no build step).
- Square `1080 × 1080` and wide `16:9` `1600 × 900` formats, dark and light themes.
- `?repo=owner/name&format=square|wide&theme=dark|light` preloading.
- Branded "DevTwitter" wordmark using the channel logo, `@DevTwitter` handle badge,
  owner avatar, huge display repo name, description with automatic RTL, star/fork/issue
  stats, language-tinted glows, topic chips, and license/updated/URL footer.
- PNG export at 2× via `html-to-image@1.11.13` with font and image preloading.
- Chrome-free screenshot mode (`S`, `Esc` to exit).
- Loading skeleton and graceful invalid-URL / 404 / GitHub rate-limit messages.
- Keyboard shortcuts: `S`, `D`, `T`, `F`, `/`, `Esc`.
- GitHub Pages deployment workflow and MIT license.
