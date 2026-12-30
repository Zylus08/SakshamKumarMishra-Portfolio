import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { canonicalOrigin } from "../src/lib/site-metadata";

test("no visible text is smaller than 11px and nothing overflows", async ({
  page,
}, info) => {
  for (const width of info.project.name === "mobile" ? [320, 390] : [768, 1440])
    for (const route of [
      "/",
      "/projects",
      "/writing",
      "/about",
      "/contact",
      "/projects/axiom",
    ]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(route);
      const result = await page.evaluate(() => ({
        small: [...document.querySelectorAll<HTMLElement>("body *")]
          .filter(
            (el) =>
              el.checkVisibility() &&
              !el.closest(".katex, svg") &&
              [...el.childNodes].some(
                (n) => n.nodeType === 3 && n.textContent!.trim(),
              ) &&
              parseFloat(getComputedStyle(el).fontSize) < 11,
          )
          .map((el) => `${el.className}: ${el.textContent!.slice(0, 40)}`),
        fits: document.documentElement.scrollWidth <= innerWidth,
      }));
      expect(result, `${route} at ${width}`).toEqual({ small: [], fits: true });
    }
});
test("articles end with accessible next reading that navigates", async ({
  page,
}) => {
  await page.goto("/projects/axiom");
  const next = page.getByRole("navigation", { name: "Keep reading" });
  await expect(next.getByRole("link")).toHaveCount(2);
  for (const theme of ["dark", "light"]) {
    await page.evaluate((value) => {
      document.documentElement.dataset.theme = value;
    }, theme);
    const scan = await new AxeBuilder({ page })
      .include(".next-reading")
      .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(scan.violations).toEqual([]);
  }
  await next.getByRole("link").first().click();
  await expect(page).toHaveURL(/\/writing\/sql-query-outgrows-memory$/);
});
test("palette finds work by technology and keeps the selection in view", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Open command palette" }).click();
  const search = page.getByRole("combobox");
  await search.fill("rust");
  await expect(page.getByRole("option", { name: /Kamish/ })).toBeVisible();
  await search.fill("resume");
  await expect(
    page.getByRole("option", { name: /(Engineering|AI|Research) Resume/ }),
  ).toHaveCount(3);
  await search.fill("");
  for (let i = 0; i < 20; i++) await page.keyboard.press("ArrowDown");
  await expect(page.locator('.palette [aria-selected="true"]')).toBeInViewport({
    ratio: 0.9,
  });
});
test("section pages carry their own social metadata", async ({ page }) => {
  for (const [route, title] of [
    ["/about", "About"],
    ["/contact", "Contact"],
    ["/projects", "Projects"],
    ["/research", "Research"],
    ["/writing", "Writing"],
  ]) {
    await page.goto(route);
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
      "content",
      title,
    );
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
      "content",
      canonicalOrigin + route,
    );
  }
});
test("First Principles metrics are labelled as repository-reported", async ({
  page,
}) => {
  await page.goto("/");
  const collection = page.locator("#first-principles");
  await expect(collection.getByText("Repository-reported")).toHaveCount(4);
  await expect(collection.getByText("VERIFIED", { exact: true })).toHaveCount(
    0,
  );
});
test("engineering leads with First Principles and ends with career pathways", async ({
  page,
}) => {
  await page.goto("/");
  expect(
    await page
      .locator(".engineering > div")
      .evaluateAll((els) => els.map((el) => el.classList[0])),
  ).toEqual([
    "section-heading",
    "first-principles-collection",
    "project-stack",
    "career-pathways",
  ]);
});
test("every listed project carries a mark and the homepage marks are distinct", async ({
  page,
}) => {
  await page.goto("/projects");
  const total = await page.locator(".entry").count();
  await expect(page.locator(".entry .project-mark")).toHaveCount(total);
  await page.goto("/");
  const marks = await page
    .locator(".engineering .project-mark")
    .evaluateAll((els) => els.map((el) => el.innerHTML));
  expect(marks).toHaveLength(11);
  expect(new Set(marks).size).toBe(11);
});
test("page changes start at the top and reading progress respects reduced motion", async ({
  page,
}) => {
  await page.goto("/projects/axiom");
  await expect(page.locator(".reading-progress")).toHaveCSS("display", "block");
  const next = page.locator(".next-reading a").first();
  await next.scrollIntoViewIfNeeded();
  await next.click();
  await expect(page).toHaveURL(/sql-query-outgrows-memory$/);
  await expect(page.locator("h1")).toBeInViewport();
  expect(await page.evaluate(() => scrollY)).toBe(0);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator(".reading-progress")).toHaveCSS("display", "none");
});
test("in-page links glide while other scrolling stays immediate", async ({
  page,
}) => {
  await page.goto("/projects/axiom");
  const html = page.locator("html");
  await expect(html).toHaveCSS("scroll-behavior", "auto");
  const link = page.locator(".contents a").last();
  const target = page.locator(".prose h2").filter({
    hasText: "References and Evidence",
  });
  await page.evaluate(() => {
    document.addEventListener(
      "click",
      () => {
        (window as unknown as { glide: string }).glide = getComputedStyle(
          document.documentElement,
        ).scrollBehavior;
      },
      { once: true },
    );
  });
  await link.click();
  expect(
    await page.evaluate(() => (window as unknown as { glide: string }).glide),
  ).toBe("smooth");
  await expect(target).toBeInViewport();
  await expect(html).toHaveCSS("scroll-behavior", "auto");
});
test("search engines get one address, dated sitemap and valid structured data", async ({
  page,
  request,
}) => {
  const graph = async () => {
    const scripts = page.locator('script[type="application/ld+json"]');
    await expect(scripts).toHaveCount(1);
    return JSON.parse((await scripts.textContent())!)["@graph"];
  };
  await page.goto("/");
  const [person, website] = await graph();
  expect(person).toMatchObject({
    "@type": "Person",
    name: "Saksham Kumar Mishra",
    url: canonicalOrigin,
  });
  expect(person.sameAs).toHaveLength(4);
  expect((await request.get(new URL(person.image).pathname)).status()).toBe(
    200,
  );
  expect(website.publisher["@id"]).toBe(person["@id"]);

  await page.goto("/projects/axiom");
  const url = `${canonicalOrigin}/projects/axiom`;
  const [article, breadcrumbs] = await graph();
  expect(article).toMatchObject({ headline: "AXIOM", url });
  expect(article.author["@id"]).toBe(person["@id"]);
  expect(breadcrumbs.itemListElement).toHaveLength(3);
  await expect(page.locator("link[rel=canonical]")).toHaveAttribute(
    "href",
    url,
  );
  await expect(page.locator('meta[property="og:type"]')).toHaveAttribute(
    "content",
    "article",
  );

  // Unverified work is not described to search engines.
  await page.goto("/research/h-star");
  await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(
    0,
  );

  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).toContain(`<loc>${url}</loc>`);
  expect(sitemap).toContain("<lastmod>2026-11-19</lastmod>");
  const descriptions = new Set<string>();
  for (const route of [
    "/",
    "/research",
    "/projects",
    "/writing",
    "/about",
    "/contact",
  ]) {
    await page.goto(route);
    const description = await page
      .locator("meta[name=description]")
      .getAttribute("content");
    expect(description!.length, route).toBeLessThanOrEqual(175);
    descriptions.add(description!);
  }
  expect(descriptions.size).toBe(6);
});
