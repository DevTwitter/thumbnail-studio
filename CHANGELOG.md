# Changelog

All notable changes to this project are documented here.
This project follows [Semantic Versioning](https://semver.org/).

## [2.1.0] — 2026-12-16

Hugging Face support.

### Added
- Hugging Face model and dataset links: `huggingface.co/owner/model`,
  `huggingface.co/datasets/owner/dataset`, `hf.co/...`, `hf:model/owner/name`,
  `hf:dataset/owner/name`, and paths inside the repo.
- Live `api/models/{owner}/{name}` and `api/datasets/{owner}/{name}` fetching.
- HF avatars resolved from the owner's organization or user profile.
- Adaptive card stats: likes / downloads / parameters for models and likes /
  downloads / rows for datasets, plus task or library flags and tag chips.
- Cleaned dataset descriptions and metadata-composed model descriptions.

### Changed
- Input, status, error, footer, and preload copy now covers both sources.
- The footer source icon switches between GitHub and Hugging Face.
- Preload links accept any source reference through `?repo=`.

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
