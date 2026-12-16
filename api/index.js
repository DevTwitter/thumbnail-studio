"use strict";

const puppeteer = require("puppeteer-core");

let chromiumPromise;
function getChromium() {
  if (!chromiumPromise) {
    chromiumPromise = import("@sparticuz/chromium").then((mod) => mod.default || mod);
  }
  return chromiumPromise;
}

const FORMATS = {
  square: { w: 1080, h: 1080 },
  wide: { w: 1600, h: 900 },
};

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, HEAD, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

function sendJson(res, status, body, extraHeaders = {}) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");
  for (const [k, v] of Object.entries(CORS)) res.setHeader(k, v);
  for (const [k, v] of Object.entries(extraHeaders)) res.setHeader(k, v);
  res.end(JSON.stringify(body));
}

function safeFilename(repo, format, theme, scale) {
  const base = repo
    .replace(/^https?:\/\//i, "")
    .replace(/[^A-Za-z0-9._-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 90) || "thumbnail";
  return `${base}-${format}-${theme}${scale === 2 ? "@2x" : ""}.png`;
}

function errorStatus(message) {
  const m = String(message || "").toLowerCase();
  if (m.includes("rate limit")) return 429;
  if (m.includes("404") || m.includes("not found")) return 404;
  if (m.includes("valid repo") || m.includes("missing ?repo")) return 400;
  return 422;
}

function originFor(req) {
  if (process.env.RENDER_ORIGIN) return process.env.RENDER_ORIGIN.replace(/\/+$/, "");
  const proto = String(req.headers["x-forwarded-proto"] || "https").split(",")[0].trim();
  const host = String(req.headers["x-forwarded-host"] || req.headers.host || "og.devtwitter.com")
    .split(",")[0].trim();
  return `${proto}://${host}`;
}

module.exports = async function handler(req, res) {
  if (req.method === "OPTIONS") {
    res.statusCode = 204;
    for (const [k, v] of Object.entries(CORS)) res.setHeader(k, v);
    res.end();
    return;
  }
  if (req.method !== "GET" && req.method !== "HEAD") {
    sendJson(res, 405, { error: "Method not allowed. Use GET." }, { Allow: "GET, HEAD, OPTIONS" });
    return;
  }

  const url = new URL(req.url || "/api", "http://localhost");
  const repo = (url.searchParams.get("repo") || url.searchParams.get("r") || "").trim();
  const format = (url.searchParams.get("format") || "square").toLowerCase();
  const theme = (url.searchParams.get("theme") || "dark").toLowerCase();
  const scaleRaw = url.searchParams.get("scale") || "1";
  const scale = Number.parseInt(scaleRaw, 10);

  if (!repo) {
    sendJson(res, 400, { error: "Missing required query parameter: repo" });
    return;
  }
  if (!FORMATS[format]) {
    sendJson(res, 400, { error: "Invalid format. Use format=square or format=wide." });
    return;
  }
  if (theme !== "dark" && theme !== "light") {
    sendJson(res, 400, { error: "Invalid theme. Use theme=dark or theme=light." });
    return;
  }
  if (!Number.isInteger(scale) || (scale !== 1 && scale !== 2)) {
    sendJson(res, 400, { error: "Invalid scale. Use scale=1 or scale=2." });
    return;
  }

  const { w, h } = FORMATS[format];
  let browser;
  try {
    const chromium = await getChromium();
    const target = new URL("/", originFor(req));
    target.searchParams.set("repo", repo);
    target.searchParams.set("format", format);
    target.searchParams.set("theme", theme);
    target.searchParams.set("render", "1");

    browser = await puppeteer.launch({
      args: chromium.args,
      defaultViewport: { width: w, height: h, deviceScaleFactor: scale },
      executablePath: await chromium.executablePath(),
      headless: "shell",
    });

    const page = await browser.newPage();
    await page.setViewport({ width: w, height: h, deviceScaleFactor: scale });
    await page.goto(target.toString(), { waitUntil: "domcontentloaded", timeout: 25000 });

    await page.waitForFunction(() => {
      const state = document.body && document.body.dataset.renderState;
      return state === "ready" || state === "error";
    }, { timeout: 28000 });

    const result = await page.evaluate(() => ({
      state: document.body.dataset.renderState,
      error: document.body.dataset.renderError || "",
    }));

    if (result.state !== "ready") {
      const message = result.error || "Could not load that repository or model.";
      sendJson(res, errorStatus(message), { error: message });
      return;
    }

    const png = await page.screenshot({ type: "png", fullPage: false });
    if (!png || !png.length) throw new Error("Chromium returned an empty screenshot");

    res.statusCode = 200;
    res.setHeader("Content-Type", "image/png");
    res.setHeader("Content-Length", String(png.length));
    res.setHeader("Content-Disposition", `inline; filename="${safeFilename(repo, format, theme, scale)}"`);
    res.setHeader("Cache-Control", "public, max-age=300, s-maxage=3600, stale-while-revalidate=86400");
    res.setHeader("X-Content-Type-Options", "nosniff");
    for (const [k, v] of Object.entries(CORS)) res.setHeader(k, v);
    if (req.method === "HEAD") res.end();
    else res.end(png);
  } catch (err) {
    console.error("thumbnail api error", err);
    sendJson(res, 502, { error: "Failed to render thumbnail. Try again in a moment." });
  } finally {
    if (browser) await browser.close().catch(() => {});
  }
};
