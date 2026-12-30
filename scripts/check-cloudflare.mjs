// Checks a Cloudflare copy of the site: every page, its data for in-app
// navigation, every asset it references, headers, 404s and the contact status.
//   npm run cf:check                  starts the built Worker locally and checks it
//   npm run cf:check -- https://...   checks a deployed copy
import { spawn, spawnSync } from "node:child_process";
import fs from "node:fs";
import { setTimeout as sleep } from "node:timers/promises";

const target = process.argv[2]?.replace(/\/$/, "");
const port = Number(process.env.SKM_CF_PORT || "3210");
const base = target || `http://127.0.0.1:${port}`;
const failures = [];
const expect = (condition, message) => {
  if (!condition) failures.push(message);
};
const get = (path, options = {}) =>
  fetch(base + path, {
    redirect: "manual",
    signal: AbortSignal.timeout(20000),
    ...options,
  });

function startWorker() {
  if (!fs.existsSync(".open-next/worker.js"))
    throw new Error("No Worker build found. Run npm run cf:build first.");
  const child = spawn(
    process.execPath,
    ["node_modules/wrangler/bin/wrangler.js", "dev", "--port", String(port)],
    { stdio: "ignore", detached: process.platform !== "win32" },
  );
  return () => {
    // Wrangler runs the Worker in a child process, so stop the whole tree.
    if (process.platform === "win32")
      spawnSync("taskkill", ["/F", "/T", "/PID", String(child.pid)]);
    else process.kill(-child.pid);
  };
}

async function ready() {
  for (let attempt = 0; attempt < 60; attempt++) {
    try {
      if ((await get("/robots.txt")).ok) return;
    } catch {}
    await sleep(1000);
  }
  throw new Error(`No response from ${base}`);
}

async function check() {
  const sitemap = await (await get("/sitemap.xml")).text();
  const pages = [
    ...new Set([
      ...[...sitemap.matchAll(/<loc>https?:\/\/[^/<]+([^<]*)<\/loc>/g)].map(
        (match) => match[1] || "/",
      ),
      // Published but deliberately left out of the sitemap.
      "/research/h-star",
      "/research/mobilelora",
    ]),
  ];
  const files = ["projects", "research", "writing"].flatMap((kind) =>
    fs.readdirSync(`src/content/${kind}`).filter((f) => f.endsWith(".mdx")),
  );
  // Home, three archives, About and Contact, plus one page per entry.
  expect(pages.length === files.length + 6, `found ${pages.length} pages`);

  const assets = new Set([
    "/icon.svg",
    "/favicon.ico",
    "/apple-icon.png",
    "/opengraph-image",
    ...fs.readdirSync("public/documents").map((file) => `/documents/${file}`),
  ]);
  await Promise.all(
    pages.map(async (page) => {
      const response = await get(page);
      const html = await response.text();
      expect(
        response.status === 200 && html.includes("<h1"),
        `${page}: status ${response.status}`,
      );
      expect(
        response.headers.get("x-frame-options") === "DENY",
        `${page}: missing security headers`,
      );
      for (const match of html.matchAll(
        /(?:src|href)="(\/(?:_next|images)[^"]+)"/g,
      ))
        assets.add(match[1].replaceAll("&amp;", "&"));
      const data = await get(`${page}?_rsc=check`, {
        headers: { RSC: "1" },
        redirect: "follow",
      });
      await data.arrayBuffer();
      expect(
        data.status === 200 &&
          data.headers.get("content-type")?.includes("x-component"),
        `${page}: navigation data status ${data.status}`,
      );
    }),
  );
  await Promise.all(
    [...assets].map(async (asset) => {
      const response = await get(asset);
      const { byteLength } = await response.arrayBuffer();
      expect(
        response.status === 200 && byteLength > 0,
        `${asset}: status ${response.status}`,
      );
    }),
  );
  for (const page of ["/missing", "/research/missing", "/projects/missing"]) {
    const response = await get(page);
    const html = await response.text();
    expect(
      response.status === 404 && html.includes("A useful detour"),
      `${page}: expected the 404 page, got ${response.status}`,
    );
  }
  const contact = await get("/api/contact");
  const { mode } = await contact.json();
  expect(
    contact.status === 200 && ["disabled", "mock", "live"].includes(mode),
    `/api/contact: status ${contact.status}`,
  );
  console.log(
    `Checked ${pages.length} pages and ${assets.size} assets at ${base}; contact is ${mode}.`,
  );
}

const stop = target ? () => {} : startWorker();
try {
  await ready();
  await check();
} finally {
  stop();
}
if (failures.length) {
  console.error(`${failures.length} failed:\n${failures.join("\n")}`);
  process.exitCode = 1;
}
