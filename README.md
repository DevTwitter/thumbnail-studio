# DevTwitter · GitHub Repo Thumbnail Studio

**v1.0.0** · [MIT licensed](LICENSE) · no build step · one `index.html`

A small, fully client-side studio that turns any GitHub repository into a polished,
channel-branded thumbnail for the **DevTwitter** Telegram channel. Paste a repo URL,
pick square or wide, dark or light, and export a 2× PNG.

<p>
  <img src="preview-square-dark.webp" alt="Square dark card for vercel/next.js" width="420">
  <img src="preview-wide-light.webp" alt="Wide light card for vercel/next.js" width="640">
</p>

---

## What it does

- **Input**: any GitHub reference — `https://github.com/a/b`, `github.com/a/b`, `a/b`,
  trailing slashes, `.git`, `/tree/...`, query strings, and `git@github.com:a/b.git`.
- **Data**: live, unauthenticated `https://api.github.com/repos/{owner}/{repo}` fetch
  (CORS, no token, no fallback data entry).
- **Card**: the DevTwitter mark + `@DevTwitter` badge, owner avatar, `owner/name`,
  the repo name in huge Space Grotesk (clamped to 2 lines), description (3–4 line
  clamp, automatic RTL + Vazirmatn for Persian/Arabic), stars / forks / open issues
  in compact form (`1.2k`, `143.9k`, `1.5m`), language dot, 2–4 topic chips, and a
  footer with SPDX license, relative `pushed_at`, and the short repo URL.
- **Formats**: square **1080 × 1080** and wide **1600 × 900** (16:9).
- **Themes**: near-black showcase theme with language-tinted glows, fine grid + film
  grain, and a 1px gradient hairline; light theme with an off-white paper feel.
- **Export**: 2× PNG through pinned `html-to-image@1.11.13`, after `document.fonts.ready`
  and image decoding. Download is a try/catch-guarded flow with an inline error message.
- **Screenshot mode**: hides all chrome, centers the card, floating **Press Esc to exit**.
- **States**: shimmer loading skeleton, invalid-URL hint, 404 "not found", and GitHub
  403 rate-limit messaging with the reset time.

## Run it

There is nothing to install. Because the page fetches from `api.github.com` and loads
fonts from Google, serve it over HTTP (not `file://`):

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

Or just deploy it to GitHub Pages (below).

## URL preloading

```
/?repo=owner/name&format=square|wide&theme=dark|light
```

Examples:

- `/?repo=vercel/next.js`
- `/?repo=novuhq/novu&format=wide&theme=light`
- `/?repo=https%3A%2F%2Fgithub.com%2Ftorvalds%2Flinux`

The address bar is kept in sync via `history.replaceState`, so any card can be shared
as a link.

## Keyboard shortcuts

| Key | Action |
| --- | --- |
| `S` | Toggle screenshot mode (`Esc` exits) |
| `D` | Download PNG |
| `T` | Toggle dark / light |
| `F` | Toggle square / wide |
| `/` | Focus the repo field |
| `Esc` | Leave screenshot mode |


## Project stats

| Metric | Value |
| --- | --- |
| Version | **1.0.0** (initial release) |
| Release date | 2026-12-14 |
| Source | 1 HTML file + docs; no npm, no build |
| `index.html` | 1,861 lines · ~144 KB |
| Formats | 1080 × 1080, 1600 × 900 |
| Runtime deps | Google Fonts (Space Grotesk, JetBrains Mono, Vazirmatn), `html-to-image@1.11.13` (pinned CDN) |
| Model used | **DeepSeek V4.1 Flash** (as reported by the build session) |
| Build time | ~**8.4 h active**, spread over 2026-12-12 → 2026-12-14 (~50 h wall clock) |
| Input tokens | **8,338,243** |
| Output tokens | **407,903** |
| Cache-read tokens | **20,868,480** |
| Total tokens processed | **29,614,626** |
| Price | $19.57 |

> Token and time figures are derived from the session transcripts for this project
> (two sessions, 302 API usage entries). "Active" time excludes idle gaps longer than
> 20 minutes. Totals include repeated cached context, which is why the cache-read
> figure is large.

## The prompt that started it

<details>
<summary>Original build prompt (verbatim)</summary>

```text
Build a single self-contained `index.html` (no build step, no npm) in the current directory: a
"GitHub repo thumbnail generator" for a Telegram channel called DevTwitter.

WHAT IT DOES
- User pastes a GitHub repo URL (accept `https://github.com/a/b`, `github.com/a/b`, `a/b`, with
  trailing slash / `.git` / `/tree/...` / query). App parses owner/repo, fetches
  `https://api.github.com/repos/{owner}/{repo}` (CORS enabled, no token) and renders a beautiful,
  branded "thumbnail" card. Also allow preloading via query params:
  `?repo=owner/name&format=square|wide&theme=dark|light`.

CARD
- Two formats, switchable: square 1080x1080 and wide 16:9 1600x900. Render the card at natural pixel
  size and scale it to fit the viewport with a CSS transform wrapper; export the UNscaled node.
- Content, in order: designed "DevTwitter" wordmark + @DevTwitter handle badge (corner); owner avatar
  (circle, crossorigin="anonymous") + `owner/name` in mono; the repo name HUGE (display font, clamp to
  2 lines); description (clamp 3-4 lines; auto `dir="rtl"` when it contains Persian/Arabic characters
  \u0600-\u06FF); a stats row with stars / forks / open issues (format 1.2k, 143.9k, 1.5m) and a
  language dot using a language->hex color map; topic chips (2-4); footer with license spdx id,
  "updated <relative time>" from pushed_at, and the repo short URL.
- Dark theme (default, showcase) AND light theme toggle. English labels only. Dark = near-black base
  with subtle language-tinted radial glows, fine grid/noise texture, 1px gradient hairline border,
  uppercase mono micro-labels with letter-spacing, restrained accent. Light = off-white with soft
  shadow and darker hairlines. Make it look premium and specific, not a generic drop-shadow card.

TYPOGRAPHY (must be intentional, not system defaults)
- Google Fonts: Space Grotesk (display/headings), JetBrains Mono (stats/meta/URL), Vazirmatn (Persian
  text). Include them via <link> with preconnect.

FEATURES
- Download PNG using html-to-image pinned to
  https://cdn.jsdelivr.net/npm/html-to-image@1.11.13/dist/html-to-image.js — wait for
  `document.fonts.ready`, use pixelRatio 2, cacheBust true, try/catch with a graceful failure message.
- Screenshot mode: hide all chrome/backdrop, center the card, floating "Press Esc to exit" hint; Esc
  restores.
- Loading skeleton while fetching.
- Error handling: invalid URL hint; 404 "repo not found"; 403 with `x-ratelimit-remaining: 0` shows a
  rate-limit message (with reset time). No manual-entry fallback and no saved token.
- Small module structure inside the one script: URL parse, fetch, render, toggles, relative time, RTL
  detection, screenshot mode, PNG export, query-param preload.

Use these verified GitHub fields: full_name, owner.login, owner.avatar_url, description,
stargazers_count, forks_count, open_issues_count, language, license.spdx_id, pushed_at, topics,
html_url, subscribers_count, archived. (watchers_count == stargazers_count, so don't show both.)

VERIFY
- Serve with `python3 -m http.server` and capture headless Chrome screenshots
  (`google-chrome --headless --screenshot --window-size=... --virtual-time-budget=8000`) for both
  formats and both themes; also test the Download PNG output actually contains fonts and the avatar.
  Watch for long-name/description overflow and RTL rendering.

Deliver exactly one file: index.html. Keep it clean, commented, and fully self-contained.
```

</details>

## Project structure

```
.
├── index.html                 # the entire app (HTML + CSS + JS, self-contained)
├── dt-logo.webp               # channel logo source (also embedded in index.html)
├── preview-square-dark.webp   # README previews
├── preview-wide-light.webp
├── README.md
├── CHANGELOG.md
├── LICENSE                    # MIT
├── .nojekyll                  # branch-based GitHub Pages
└── .github/workflows/pages.yml
```

## Notes and limits

- **No token, no storage.** The GitHub API is called anonymously; responses are cached only
  in memory for the current page session. Unauthenticated GitHub API quota is 60 requests/hour
  per IP, and the UI explains the reset time when it is hit.
- **Network required.** Fonts come from Google Fonts and the export library from jsDelivr.
  The card itself is drawn with local CSS; the avatar is fetched from GitHub.
- **CORS.** The avatar is loaded with `crossorigin="anonymous"` because the PNG export needs
  pixel access; GitHub's avatar CDN allows this.
- **Export fidelity.** PNG export waits for fonts and images, then rasterizes at 2×
  (2160 × 2160 / 3200 × 1800). If the CDN or fonts fail, the UI reports the export failure
  instead of silently producing a broken file.

## License

[MIT](LICENSE) © 2026 DevTwitter
