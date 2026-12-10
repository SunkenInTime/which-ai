import { expect, test } from "@playwright/test";
import { galleryManifest } from "@/lib/gallery-manifest";

const IDENTITY_SLUGS = Array.from(
  new Set(galleryManifest.flatMap((entry) => [entry.group, entry.model])),
);

function hasSlugToken(value: string, slug: string): boolean {
  const escaped = slug.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`(?:^|[^a-z0-9])${escaped}(?:$|[^a-z0-9])`, "i").test(value);
}

test("/lab-guess masks the preview iframe URL and scrubs leaking link hrefs", async ({ page }) => {
  test.setTimeout(90_000);
  await page.goto("/lab-guess");

  const iframe = page.locator("iframe").first();
  await expect(iframe).toBeVisible();

  const frame = page.frameLocator("iframe").first();
  await expect(frame.locator("[data-gallery-generation]")).toBeVisible({ timeout: 60_000 });

  await expect
    .poll(() =>
      iframe.evaluate((el) => (el as HTMLIFrameElement).contentWindow?.location.pathname ?? ""),
    )
    .toBe("/lab-guess/preview");

  const resolvedHrefs = await frame
    .locator("a[href], area[href]")
    .evaluateAll((elements) =>
      elements.map((el) =>
        el instanceof HTMLAnchorElement || el instanceof HTMLAreaElement
          ? el.href
          : (el.getAttribute("href") ?? ""),
      ),
    );

  for (const href of resolvedHrefs) {
    for (const slug of IDENTITY_SLUGS) {
      expect(hasSlugToken(href, slug), `href "${href}" leaked "${slug}"`).toBe(false);
    }
  }
});
