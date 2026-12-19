# Changelog

All notable changes to this project are documented here.
This project follows [Semantic Versioning](https://semver.org/).

## [2.3.0] — 2026-12-19

GitHub pull request cards.

### Added
- GitHub PR references: `github.com/owner/repo/pull/27`, `owner/repo/pull/27`, and
  `?repo=...` preload links, including links with extra path segments such as `/files`
  or `/commits`.
- Live unauthenticated `api.github.com/repos/{owner}/{repo}/pulls/{number}` fetching.
- PR cards with author avatar and login, `#number` + title, Open / Draft / Closed /
  Merged state, labels as chips, comments / commits / files stats, additions/deletions
  in the footer, relative update time, short PR URL, and placeholder/fallback copy.
- The image API accepts PR references and returns PNG output for them.

### Changed
- Input hint, errors, metadata, examples, and docs now cover pull requests.
- Footer diff styling (additions green, deletions red) for PR cards.
- Version bumped to `2.3.0`.

### Fixed
- Vercel Function converted to native ESM and Chromium binaries included with
  `includeFiles`, fixing `ERR_REQUIRE_ESM` / `FUNCTION_INVOCATION_FAILED` deployments.

## [2.2.0] — 2026-12-16

Vercel image API.

### Added
- `GET /api?repo=<source>&format=square|wide&theme=dark|light&scale=1|2` returns the
  rendered thumbnail as `image/png` (`1600 × 900` wide, `1080 × 1080` square by default;
  `scale=2` doubles the output).
- Vercel Function in `api/index.js` using `puppeteer-core` + `@sparticuz/chromium`,
  with JSON errors (`400`/`404`/`422`/`429`/`502`), CDN caching, CORS, and `HEAD` support.
- Clean `render=1` page mode that hides all chrome and lays the card out at natural size
  for server-side screenshots.
- The `@DevTwitter` badge links to `https://t.me/devtwitter`.

### Changed
- Topbar and metadata version bumped to `2.2.0`.
- README documents the image API, parameters, and Vercel deployment setup.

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
