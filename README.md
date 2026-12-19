# DevTwitter · Repo & Model Thumbnail Studio

**v2.3.0** · [MIT licensed](LICENSE) · no build step · one `index.html` + Vercel image API

A small studio that turns any GitHub repository, GitHub pull request, or Hugging Face
model/dataset into a polished, channel-branded thumbnail for the **DevTwitter** Telegram
channel. Paste a URL, pick square or wide, dark or light, and export a 2× PNG — or request
the rendered PNG directly from the image API.

<p>
  <img src="preview-square-dark.webp" alt="Square dark card for vercel/next.js" width="420">
  <img src="preview-wide-light.webp" alt="Wide light card for vercel/next.js" width="640">
</p>

---

## What it does

- **Input**: any GitHub reference — `https://github.com/a/b`, `github.com/a/b`, `a/b`,
  trailing slashes, `.git`, `/tree/...`, query strings, and `git@github.com:a/b.git`.
  Pull request URLs and paths also work — `github.com/a/b/pull/27`, `a/b/pull/27`, and
  links with extra path segments such as `/files` or `/commits`. Also any Hugging Face
  model or dataset link — `huggingface.co/owner/model`,
  `huggingface.co/datasets/owner/dataset`, `hf.co/...`, `hf:model/owner/name`,
  `hf:dataset/owner/name`, or a path inside the repo.
- **Data**: live, unauthenticated GitHub (`api.github.com/repos/{owner}/{repo}` and
  `/pulls/{number}`) and Hugging Face (`api/models/...` / `api/datasets/...`) fetches
  (CORS, no token, no fallback data entry).
- **Card**: the DevTwitter mark + `@DevTwitter` badge, source avatar, `owner/name`,
  the repo name in huge Space Grotesk (clamped to 2 lines), description (3–4 line
  clamp, automatic RTL + Vazirmatn for Persian/Arabic), compact stats, source/task
  state dot, 2–4 topic chips, and a footer with license or diff, relative update time,
  and the short URL. GitHub repos show stars / forks / open issues, language, and the
  SPDX license. Pull requests show the author avatar, `#number` + title, open / draft /
  closed / merged state, labels, comments / commits / files, and green/red additions /
  deletions in the footer. Hugging Face shows likes / downloads / parameters (models)
  or rows (datasets), the task or library, and the license. Model descriptions are
  composed from metadata; dataset cards are cleaned and truncated. HF avatars come
  from the owner's Hugging Face profile.
- **Formats**: square **1080 × 1080** and wide **1600 × 900** (16:9).
- **Themes**: near-black showcase theme with language-tinted glows, fine grid + film
  grain, and a 1px gradient hairline; light theme with an off-white paper feel.
- **Export**: 2× PNG through pinned `html-to-image@1.11.13`, after `document.fonts.ready`
  and image decoding. Download is a try/catch-guarded flow with an inline error message.
- **Image API**: `GET /api` renders the same card with headless Chromium and returns
  `image/png` directly (Vercel Function).
- **Screenshot mode**: hides all chrome, centers the card, floating **Press Esc to exit**.
- **States**: shimmer loading skeleton, invalid-URL hint, 404 "not found", and GitHub
  403 rate-limit messaging with the reset time.

## Run it

The static studio has no build step. Because the page fetches from `api.github.com` and
loads fonts from Google, serve it over HTTP (not `file://`):

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

To run the image API locally, install the function dependencies and use Vercel's dev
server (`vercel dev`), or invoke `api/index.js` with `RENDER_ORIGIN` pointing at the
static server. Deploying to Vercel installs these dependencies automatically from
`package.json`.

## URL preloading

```
/?repo=owner/name&format=square|wide&theme=dark|light
```

Examples:

- `/?repo=vercel/next.js`
- `/?repo=anthropics/rattle/pull/27&format=wide&theme=dark`
- `/?repo=novuhq/novu&format=wide&theme=light`
- `/?repo=https%3A%2F%2Fgithub.com%2Ftorvalds%2Flinux`
- `/?repo=huggingface.co/google-bert/bert-base-uncased`
- `/?repo=huggingface.co%2Fdatasets%2Frajpurkar%2Fsquad&format=wide&theme=light`
- `/?repo=hf:model%2Fsentence-transformers%2Fall-MiniLM-L6-v2`

The address bar is kept in sync via `history.replaceState`, so any card can be shared
as a link.


## Image API

Deployed on Vercel, the project exposes a public endpoint that returns the rendered
thumbnail as the HTTP response:

```http
GET https://og.devtwitter.com/api?repo=DevTwitter%2Fthumbnail-studio&format=wide&theme=dark
```

The response is a `200 image/png`, for example `1600 × 900` for `format=wide`.

| Query | Values | Default | Notes |
| --- | --- | --- | --- |
| `repo` | GitHub PR/repo or HF reference | required | Same formats as the studio: `owner/name`, `owner/name/pull/27`, `huggingface.co/datasets/owner/name`, etc. |
| `format` | `square`, `wide` | `square` | `1080 × 1080` or `1600 × 900` at `scale=1`. |
| `theme` | `dark`, `light` | `dark` | Card theme. |
| `scale` | `1`, `2` | `1` | `scale=2` doubles the output (`2160 × 2160` / `3200 × 1800`). |

- Responses are CDN-cacheable (`s-maxage=3600`, `stale-while-revalidate=86400`) and send
  `Access-Control-Allow-Origin: *`.
- Errors are returned as JSON with an appropriate status: `400` invalid/missing input,
  `404` source not found, `429` GitHub rate limit, `422` other source errors, `502`
  rendering failure.
- The function uses `puppeteer-core` and `@sparticuz/chromium` in `api/index.js`. It
  loads the studio from the deployment's own origin; override with `RENDER_ORIGIN` if
  needed (for example `RENDER_ORIGIN=http://localhost:8000` during local testing).
- Cold starts take a few seconds; warm requests are much faster.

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
| Version | **2.3.0** (GitHub pull requests + HF + image API) |
| Release date | 2026-12-16 |
| Source | 1 HTML file + docs + one Vercel API function; no build |
| `index.html` | 2,215 lines · ~160 KB |
| Formats | 1080 × 1080, 1600 × 900 |
| Sources | GitHub repos, GitHub pull requests, Hugging Face models, Hugging Face datasets |
| Runtime deps | Google Fonts (Space Grotesk, JetBrains Mono, Vazirmatn), `html-to-image@1.11.13` (pinned CDN); API: `puppeteer-core`, `@sparticuz/chromium` |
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
├── index.html                 # the entire studio app (HTML + CSS + JS, self-contained)
├── api/index.js               # Vercel Function: GET /api → image/png
├── package.json               # API runtime dependencies
├── package-lock.json
├── vercel.json                # function memory / max duration
├── dt-logo.webp               # channel logo source (also embedded in index.html)
├── preview-square-dark.webp   # README previews
├── preview-wide-light.webp
├── README.md
├── CHANGELOG.md
├── LICENSE                    # MIT
├── CNAME                      # custom domain for the static deployment
└── .nojekyll
```

## Notes and limits

- **No token, no storage.** The GitHub and Hugging Face APIs are called anonymously; responses
  are cached only in memory for the current page session. Unauthenticated GitHub API quota is
  60 requests/hour per IP, and the UI explains the reset time when it is hit. Hugging Face
  public endpoints used here have separate, much higher limits and may rate-limit bursts.
- **Network required.** Fonts come from Google Fonts and the export library from jsDelivr.
  The card itself is drawn with local CSS; the avatar is fetched from GitHub or Hugging Face.
- **CORS.** The avatar is loaded with `crossorigin="anonymous"` because the PNG export needs
  pixel access; both GitHub's and Hugging Face's avatar CDNs allow this. Hugging Face exposes
  public API endpoints with permissive CORS, so no proxy is required.
- **Export fidelity.** PNG export waits for fonts and images, then rasterizes at 2×
  (2160 × 2160 / 3200 × 1800). If the CDN or fonts fail, the UI reports the export failure
  instead of silently producing a broken file.
- **API limits.** The API runs a real headless Chromium process per cache miss, so it is
  subject to Vercel function memory/time limits and cold-start latency. Successful
  images are cached by the Vercel CDN; errors are never cached.

## License

[MIT](LICENSE) © 2026 DevTwitter
