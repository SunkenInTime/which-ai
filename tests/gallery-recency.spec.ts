import { test, expect } from "@playwright/test";
import { galleryManifest } from "@/lib/gallery-manifest";
import { isGalleryModelArchivedWithinGroup } from "@/lib/gallery-archived";
import { sortGalleryEntriesByFamily, sortGalleryEntriesForHome } from "@/lib/gallery-model-order";
import {
  NEW_ARRIVAL_WINDOW_DAYS,
  formatGalleryAddedDate,
  getGalleryEntryAddedAt,
  getGalleryEntryNewArrival,
  isoDateToUtcMs,
  sortGalleryEntriesNewFirst,
} from "@/lib/gallery-recency";
import type { GalleryEntry } from "@/lib/gallery-types";

const DAY_MS = 24 * 60 * 60 * 1000;
const MUSE_WONDER_ADDED = isoDateToUtcMs("2026-10-12");

function groupEntries(group: GalleryEntry["group"]) {
  return galleryManifest.filter((entry) => entry.group === group);
}

test.describe("gallery recency data", () => {
  test("every manifest entry has an added-at date", () => {
    const missing = galleryManifest
      .filter((entry) => getGalleryEntryAddedAt(entry) === null)
      .map((entry) => `${entry.group}/${entry.model}`);
    expect(missing).toEqual([]);
  });

  test("formats added dates in UTC", () => {
    expect(formatGalleryAddedDate("2026-10-12")).toBe("Oct 12");
    expect(formatGalleryAddedDate("2026-03-01")).toBe("Mar 1");
  });
});

test.describe("new-arrival policy", () => {
  test("Muse Wonder 1.0 is new on the day it landed and expires after the window", () => {
    const entries = groupEntries("with-design-skill");
    const museWonder = entries.find((entry) => entry.model === "muse-wonder-1.0")!;

    expect(getGalleryEntryNewArrival(entries, museWonder, MUSE_WONDER_ADDED)).toBe("2026-10-12");
    const lastDay = MUSE_WONDER_ADDED + (NEW_ARRIVAL_WINDOW_DAYS - 1) * DAY_MS;
    expect(getGalleryEntryNewArrival(entries, museWonder, lastDay)).toBe("2026-10-12");
    const expired = MUSE_WONDER_ADDED + NEW_ARRIVAL_WINDOW_DAYS * DAY_MS;
    expect(getGalleryEntryNewArrival(entries, museWonder, expired)).toBeNull();
  });

  test("a future added date is not new", () => {
    const entries = groupEntries("with-design-skill");
    const museWonder = entries.find((entry) => entry.model === "muse-wonder-1.0")!;
    expect(getGalleryEntryNewArrival(entries, museWonder, MUSE_WONDER_ADDED - 1)).toBeNull();
    expect(getGalleryEntryNewArrival(entries, museWonder, MUSE_WONDER_ADDED - 3 * DAY_MS)).toBeNull();
  });

  test("archived entries are never new, even inside the window", () => {
    for (const group of ["with-design-skill", "with-taste-skill", "without-design-skill"] as const) {
      const entries = groupEntries(group);
      for (const entry of entries) {
        if (!isGalleryModelArchivedWithinGroup(entries, entry)) continue;
        const addedAt = getGalleryEntryAddedAt(entry);
        if (!addedAt) continue;
        // An archived entry must stay unbadged even on its own added day.
        expect(
          getGalleryEntryNewArrival(entries, entry, isoDateToUtcMs(addedAt)),
          `${group}/${entry.model}`,
        ).toBeNull();
      }
    }
  });

  test("only Muse Wonder 1.0 is new in every group", () => {
    for (const group of ["with-design-skill", "with-taste-skill", "without-design-skill"] as const) {
      const entries = groupEntries(group);
      const fresh = entries
        .filter((entry) => getGalleryEntryNewArrival(entries, entry, isoDateToUtcMs("2026-10-12")))
        .map((entry) => entry.model)
        .toSorted();
      expect(fresh).toEqual(["muse-wonder-1.0"]);
    }
  });
});

test.describe("home sort", () => {
  test("hoists new arrivals ahead of the family order, newest first", () => {
    const entries = groupEntries("with-design-skill");
    const sorted = sortGalleryEntriesForHome(entries, { now: MUSE_WONDER_ADDED });
    const models = sorted.map((entry) => entry.model);

    expect(models[0]).toBe("muse-wonder-1.0");
    const rest = sorted.slice(1);
    expect(rest.map((entry) => entry.model)).toEqual(
      sortGalleryEntriesByFamily(rest).map((entry) => entry.model),
    );
  });

  test("falls back to family order when no reference time is given", () => {
    const entries = groupEntries("with-design-skill");
    expect(sortGalleryEntriesForHome(entries).map((entry) => entry.model)).toEqual(
      sortGalleryEntriesByFamily(entries).map((entry) => entry.model),
    );
  });

  test("keeps the incoming order once every arrival has expired", () => {
    const entries = sortGalleryEntriesByFamily(groupEntries("without-design-skill"));
    const farFuture = MUSE_WONDER_ADDED + 365 * DAY_MS;
    expect(sortGalleryEntriesNewFirst(entries, farFuture)).toEqual(entries);
  });
});

test.describe("home page new-arrival treatment", () => {
  test("new cards lead their section and archived rows are never badged", async ({ page }) => {
    await page.goto("/");
    const sections = page.locator("main section[aria-labelledby]");
    const count = await sections.count();
    expect(count).toBeGreaterThan(0);

    for (let i = 0; i < count; i += 1) {
      const cards = sections.nth(i).getByTestId("gallery-card");
      const flags = await cards.evaluateAll((nodes) =>
        nodes.map((node) => node.getAttribute("data-new-arrival") === "true"),
      );
      const firstOld = flags.indexOf(false);
      const lastNew = flags.lastIndexOf(true);
      if (firstOld !== -1 && lastNew !== -1) expect(lastNew).toBeLessThan(firstOld);
    }

    const newCards = page.locator('[data-testid="gallery-card"][data-new-arrival="true"]');
    const newCount = await newCards.count();
    for (let i = 0; i < newCount; i += 1) {
      const card = newCards.nth(i);
      await expect(card.getByTestId("gallery-card-new-arrival")).toContainText(/added \w{3} \d{1,2}/i);
      await expect(card.getByText("Archived", { exact: true })).toHaveCount(0);
    }
  });

  test("archived search results are not badged as new", async ({ page }) => {
    await page.goto("/?q=Union%20Alpha");
    const cards = page.getByTestId("gallery-card");
    await expect(cards.first()).toBeVisible();
    await expect(cards.first().getByText("Archived", { exact: true })).toBeVisible();
    await expect(page.locator('[data-testid="gallery-card"][data-new-arrival="true"]')).toHaveCount(0);
  });
});

test("Luna 6 no longer has a new badge", () => {
  for (const group of ["with-design-skill", "without-design-skill"] as const) {
    const entries = groupEntries(group);
    const luna = entries.find((entry) => entry.model === "luna-6")!;
    expect(getGalleryEntryNewArrival(entries, luna, isoDateToUtcMs("2026-09-23"))).toBeNull();
  }
  expect(groupEntries("with-taste-skill").some((entry) => entry.model === "luna-6")).toBe(false);
});

test("Sonnet 5.5 no longer has a new badge", () => {
  for (const group of ["with-design-skill", "with-taste-skill", "without-design-skill"] as const) {
    const entries = groupEntries(group);
    const sonnet = entries.find((entry) => entry.model === "sonnet-5.5")!;
    expect(getGalleryEntryNewArrival(entries, sonnet, isoDateToUtcMs("2026-09-28"))).toBeNull();
  }
});

test("all previous models stay unbadged even on their addition dates", () => {
  for (const entry of galleryManifest.filter(entry => !(["muse-wonder-1.0", "gemini-4-argon", "kimi-k3-1-pro", "deepseek-v4-1-flash", "gpt-6.2-astra", "sol-6-2", "gemini-4-neon", "glm-5.4", "opus-5.5", "fable-5.2", "swe-2.1", "ergo-1.0", "juice-1", "gpt-6.3-astra", "gemini-helium", "opus-5.6", "sonnet-5.6"] as string[]).includes(entry.model))) {
    const date = getGalleryEntryAddedAt(entry)!;
    expect(getGalleryEntryNewArrival(groupEntries(entry.group), entry, isoDateToUtcMs(date))).toBeNull();
  }
});

test("the With Gemini Design Skill cards are new on November 24; Opus 5.5 and Fable 5.2 elsewhere stay unbadged", () => {
  const now = isoDateToUtcMs("2026-11-24");
  const gemini = groupEntries("with-gemini-design-skill");
  expect(gemini.map((entry) => entry.model).sort()).toEqual(["fable-5.2", "gemini-4-neon", "gpt-6.2-astra", "opus-5.5"]);
  for (const entry of gemini) {
    expect(getGalleryEntryNewArrival(gemini, entry, now)).toBe("2026-11-24");
    expect(getGalleryEntryNewArrival(gemini, entry, isoDateToUtcMs("2026-12-08"))).toBeNull();
  }
  for (const group of ["with-design-skill", "with-taste-skill", "without-design-skill"] as const) {
    const entries = groupEntries(group);
    for (const model of ["opus-5.5", "fable-5.2"]) {
      const entry = entries.find((e) => e.model === model);
      if (entry) expect(getGalleryEntryNewArrival(entries, entry, now)).toBeNull();
    }
  }
});

test("Argon joins Muse as a new arrival on October 13 and leads every group", () => {
  for (const group of ["with-design-skill", "with-taste-skill", "without-design-skill"] as const) {
    const entries = groupEntries(group);
    const now = isoDateToUtcMs("2026-10-13");
    const arrivals = entries.filter(entry => getGalleryEntryNewArrival(entries, entry, now)).map(entry => entry.model).sort();
    expect(arrivals).toEqual(["gemini-4-argon", "muse-wonder-1.0"]);
    expect(sortGalleryEntriesForHome(entries, { now })[0].model).toBe("gemini-4-argon");
  }
});

test("Kimi K3.1 Pro leads all groups on October 23 and its badge expires", () => {
  for (const group of ["with-design-skill", "with-taste-skill", "without-design-skill"] as const) {
    const entries = groupEntries(group);
    const kimi = entries.find(entry => entry.model === "kimi-k3-1-pro")!;
    const now = isoDateToUtcMs("2026-10-23");
    expect(getGalleryEntryNewArrival(entries, kimi, now)).not.toBeNull();
    expect(sortGalleryEntriesForHome(entries, { now })[0].model).toBe("kimi-k3-1-pro");
    expect(getGalleryEntryNewArrival(entries, kimi, isoDateToUtcMs("2026-11-06"))).toBeNull();
  }
});

test("DeepSeek V4.1 Flash leads all groups on October 29 and its badge expires", () => {
  for (const group of ["with-design-skill", "with-taste-skill", "without-design-skill"] as const) {
    const entries = groupEntries(group);
    const deepseek = entries.find(entry => entry.model === "deepseek-v4-1-flash")!;
    const now = isoDateToUtcMs("2026-10-29");
    expect(getGalleryEntryNewArrival(entries, deepseek, now)).not.toBeNull();
    expect(sortGalleryEntriesForHome(entries, { now })[0].model).toBe("deepseek-v4-1-flash");
    expect(getGalleryEntryNewArrival(entries, deepseek, isoDateToUtcMs("2026-11-12"))).toBeNull();
  }
});

test("GLM 5.4 leads its two groups on November 23 and its badge expires", () => {
  for (const group of ["with-design-skill", "without-design-skill"] as const) {
    const entries = groupEntries(group);
    const glm = entries.find(entry => entry.model === "glm-5.4")!;
    const now = isoDateToUtcMs("2026-11-23");
    expect(getGalleryEntryNewArrival(entries, glm, now)).not.toBeNull();
    expect(sortGalleryEntriesForHome(entries, { now })[0].model).toBe("glm-5.4");
    expect(getGalleryEntryNewArrival(entries, glm, isoDateToUtcMs("2026-12-07"))).toBeNull();
  }
});

test("SWE-2.1 leads its three groups on November 25 and its badge expires", () => {
  for (const group of ["with-design-skill", "with-taste-skill", "without-design-skill"] as const) {
    const entries = groupEntries(group);
    const swe = entries.find(entry => entry.model === "swe-2.1")!;
    const now = isoDateToUtcMs("2026-11-25");
    expect(getGalleryEntryNewArrival(entries, swe, now)).not.toBeNull();
    expect(sortGalleryEntriesForHome(entries, { now })[0].model).toBe("swe-2.1");
    expect(getGalleryEntryNewArrival(entries, swe, isoDateToUtcMs("2026-12-09"))).toBeNull();
  }
});

test("Ergo 1.0 leads its two groups on December 1 and its badge expires", () => {
  for (const group of ["with-design-skill", "without-design-skill"] as const) {
    const entries = groupEntries(group);
    const ergo = entries.find(entry => entry.model === "ergo-1.0")!;
    const now = isoDateToUtcMs("2026-12-01");
    expect(getGalleryEntryNewArrival(entries, ergo, now)).not.toBeNull();
    expect(sortGalleryEntriesForHome(entries, { now })[0].model).toBe("ergo-1.0");
    expect(getGalleryEntryNewArrival(entries, ergo, isoDateToUtcMs("2026-12-15"))).toBeNull();
  }
});

test("Juice-1 leads Without Design Skill on December 4 and its badge expires", () => {
  const entries = groupEntries("without-design-skill");
  const juice = entries.find(entry => entry.model === "juice-1")!;
  const now = isoDateToUtcMs("2026-12-04");
  expect(getGalleryEntryNewArrival(entries, juice, now)).not.toBeNull();
  expect(sortGalleryEntriesForHome(entries, { now })[0].model).toBe("juice-1");
  expect(getGalleryEntryNewArrival(entries, juice, isoDateToUtcMs("2026-12-18"))).toBeNull();
});

test("GPT-6.3 Astra leads its two groups on December 11 and its badge expires", () => {
  for (const group of ["with-design-skill", "without-design-skill"] as const) {
    const entries = groupEntries(group);
    const astra = entries.find(entry => entry.model === "gpt-6.3-astra")!;
    const now = isoDateToUtcMs("2026-12-11");
    expect(getGalleryEntryNewArrival(entries, astra, now)).toBe("2026-12-11");
    expect(sortGalleryEntriesForHome(entries, { now })[0].model).toBe("gpt-6.3-astra");
    expect(getGalleryEntryNewArrival(entries, astra, isoDateToUtcMs("2026-12-25"))).toBeNull();
  }
});

test("Gemini Helium leads its two groups on December 19 and its badge expires", () => {
  for (const group of ["with-design-skill", "without-design-skill"] as const) {
    const entries = groupEntries(group);
    const helium = entries.find(entry => entry.model === "gemini-helium")!;
    const now = isoDateToUtcMs("2026-12-19");
    expect(getGalleryEntryNewArrival(entries, helium, now)).toBe("2026-12-19");
    expect(sortGalleryEntriesForHome(entries, { now })[0].model).toBe("gemini-helium");
    expect(getGalleryEntryNewArrival(entries, helium, isoDateToUtcMs("2027-01-02"))).toBeNull();
  }
});

test("Gemini Helium is its own lineage, so no Gemini 4 card is archived", () => {
  for (const group of ["with-design-skill", "without-design-skill"] as const) {
    const entries = groupEntries(group);
    for (const model of ["gemini-helium", "gemini-4-neon", "gemini-4-carbon"]) {
      expect(isGalleryModelArchivedWithinGroup(entries, entries.find(entry => entry.model === model)!)).toBe(false);
    }
  }
});

test("Opus 5.6 leads its three groups on December 21 and its badge expires", () => {
  for (const group of ["with-design-skill", "with-taste-skill", "without-design-skill"] as const) {
    const entries = groupEntries(group);
    const opus = entries.find(entry => entry.model === "opus-5.6")!;
    const now = isoDateToUtcMs("2026-12-21");
    expect(getGalleryEntryNewArrival(entries, opus, now)).toBe("2026-12-21");
    expect(sortGalleryEntriesForHome(entries, { now })[0].model).toBe("opus-5.6");
    expect(getGalleryEntryNewArrival(entries, opus, isoDateToUtcMs("2027-01-04"))).toBeNull();
  }
});

test("Sonnet 5.6 comes right after Opus 5.6 on December 21, is new, and archives Sonnet 5.5", () => {
  const now = isoDateToUtcMs("2026-12-21");
  for (const group of ["with-design-skill", "with-taste-skill", "without-design-skill"] as const) {
    const entries = groupEntries(group);
    const sonnet = entries.find(entry => entry.model === "sonnet-5.6")!;
    expect(getGalleryEntryNewArrival(entries, sonnet, now)).toBe("2026-12-21");
    expect(sortGalleryEntriesForHome(entries, { now }).slice(0, 2).map(entry => entry.model)).toEqual(["opus-5.6", "sonnet-5.6"]);
    expect(isGalleryModelArchivedWithinGroup(entries, sonnet)).toBe(false);
    expect(isGalleryModelArchivedWithinGroup(entries, entries.find(entry => entry.model === "sonnet-5.5")!)).toBe(true);
  }
});

test("Opus 5.6 archives Opus 5.5 only in the sections where 5.6 has a card", () => {
  for (const group of ["with-design-skill", "with-taste-skill", "without-design-skill"] as const) {
    const entries = groupEntries(group);
    expect(isGalleryModelArchivedWithinGroup(entries, entries.find(entry => entry.model === "opus-5.5")!)).toBe(true);
    expect(isGalleryModelArchivedWithinGroup(entries, entries.find(entry => entry.model === "opus-5.6")!)).toBe(false);
  }
  // With Gemini Design Skill and With Juice have no Opus 5.6 card yet, so 5.5 stays visible.
  for (const group of ["with-gemini-design-skill", "with-juice"] as const) {
    const entries = groupEntries(group);
    expect(entries.some(entry => entry.model === "opus-5.6")).toBe(false);
    expect(isGalleryModelArchivedWithinGroup(entries, entries.find(entry => entry.model === "opus-5.5")!)).toBe(false);
  }
});

test("GPT-6.3 Astra archives GPT-6.2 Astra only in the sections where 6.3 has a card", () => {
  for (const group of ["with-design-skill", "without-design-skill"] as const) {
    const entries = groupEntries(group);
    expect(isGalleryModelArchivedWithinGroup(entries, entries.find(entry => entry.model === "gpt-6.2-astra")!)).toBe(true);
    expect(isGalleryModelArchivedWithinGroup(entries, entries.find(entry => entry.model === "gpt-6.3-astra")!)).toBe(false);
  }
  // With Taste Skill, With Gemini Design Skill and With Juice have no GPT-6.3 Astra card yet, so 6.2 stays visible.
  for (const group of ["with-taste-skill", "with-gemini-design-skill", "with-juice"] as const) {
    const entries = groupEntries(group);
    expect(entries.some(entry => entry.model === "gpt-6.3-astra")).toBe(false);
    expect(isGalleryModelArchivedWithinGroup(entries, entries.find(entry => entry.model === "gpt-6.2-astra")!)).toBe(false);
  }
});

test("the With Juice cards are new on December 4 and only there", () => {
  const now = isoDateToUtcMs("2026-12-04");
  const juice = groupEntries("with-juice");
  expect(juice.map((entry) => entry.model).sort()).toEqual(["fable-5.2", "gpt-6.2-astra", "opus-5.5"]);
  for (const entry of juice) {
    expect(getGalleryEntryNewArrival(juice, entry, now)).toBe("2026-12-04");
    expect(getGalleryEntryNewArrival(juice, entry, isoDateToUtcMs("2026-12-18"))).toBeNull();
  }
  // With Gemini Design Skill is left out: its own November 24 window still runs on December 4.
  for (const group of ["with-design-skill", "with-taste-skill", "without-design-skill"] as const) {
    const entries = groupEntries(group);
    for (const model of ["opus-5.5", "fable-5.2", "gpt-6.2-astra"]) {
      const entry = entries.find((e) => e.model === model);
      if (entry) expect(getGalleryEntryNewArrival(entries, entry, now)).toBeNull();
    }
  }
});

