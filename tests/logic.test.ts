import { describe, expect, it } from "vitest";
import { projects } from "@/data/projects";
import { technologyGroups } from "@/data/technologies";
import { validateContact } from "@/lib/contact";
import { getDictionary } from "@/i18n";
import { locales, negotiate, stripLocale } from "@/i18n/config";
import { filterProjects, getAdjacent, getProjects } from "@/lib/projects";
import { createRateLimiter } from "@/lib/rate-limit";
import { debounce, dividerOutput, median } from "@/lib/signal";
import { commands, runCommand } from "@/lib/terminal";
import { existsSync } from "node:fs";

describe("project data", () => {
  it("has unique slugs", () => expect(new Set(projects.map((p) => p.slug)).size).toBe(projects.length));
  it("references only existing screenshots", () => {
    for (const s of projects.flatMap((p) => p.screenshots)) expect(existsSync(`public${s.src}`), s.src).toBe(true);
  });
  it("links technologies to existing projects", () => {
    for (const slug of technologyGroups.flatMap((g) => g.items.flatMap((i) => i.usedIn))) expect(projects.some((p) => p.slug === slug), slug).toBe(true);
  });
  it("filters by category and text", () => {
    expect(filterProjects(getProjects("en"), "iot", "").map((p) => p.slug)).toEqual(["smart-gym", "station"]);
    expect(filterProjects(getProjects("en"), "all", "  supabase ").map((p) => p.slug)).toEqual(["tawla"]);
    expect(filterProjects(getProjects("en"), "web", "zzz")).toEqual([]);
  });
  it("wraps previous and next", () => {
    expect(getAdjacent(projects[0].slug, "en")?.previous.slug).toBe(projects.at(-1)?.slug);
    expect(getAdjacent("missing", "en")).toBeNull();
  });
});

/** Every path in a value, with array lengths, so two languages can be compared. */
const shape = (value: unknown, path = ""): string[] =>
  value && typeof value === "object" ? Object.entries(value).flatMap(([k, v]) => shape(v, `${path}.${k}`)) : [`${path}:${value === null ? "null" : typeof value}`];

describe("languages", () => {
  it("have the same structure, list lengths and placeholders", () => {
    const reference = shape(getDictionary("en"));
    const slots = (lang: (typeof locales)[number]) => JSON.stringify(getDictionary(lang)).match(/\{\w+\}/g)?.sort();
    for (const lang of locales) {
      expect(shape(getDictionary(lang)), lang).toEqual(reference);
      expect(slots(lang), lang).toEqual(slots("en"));
    }
  });
  it("describe every project", () => {
    for (const lang of locales) for (const p of projects) expect(getDictionary(lang).projects[p.slug], `${lang}/${p.slug}`).toBeDefined();
  });
  it("pick the visitor's language", () => {
    expect(negotiate(undefined, "ar-TN,fr;q=0.8")).toBe("ar");
    expect(negotiate(undefined, "de,fr;q=0.5,en;q=0.9")).toBe("en");
    expect(negotiate("fr", "ar")).toBe("fr");
    expect(negotiate("xx", null)).toBe("en");
    expect(stripLocale("/ar/projects/tawla")).toBe("/projects/tawla");
    expect(stripLocale("/fr")).toBe("/");
  });
});

describe("terminal", () => {
  it("answers every command", () => {
    for (const c of commands.filter((c) => c !== "clear")) expect(runCommand(c, "ar").length).toBeGreaterThan(0);
    expect(runCommand(" CLEAR ", "en")).toBe("clear");
  });
  it("rejects anything else, including prototype keys", () => {
    for (const input of ["rm -rf /", "constructor", "__proto__", "toString"]) {
      const result = runCommand(input, "en");
      expect(result).not.toBe("clear");
      expect((result as { text: string }[])[0].text).toContain("Unknown command");
    }
  });
});

describe("contact validation", () => {
  const good = { name: "Ada", email: "ada@example.com", subject: "Hello", message: "A message long enough." };
  it("accepts a valid message", () => expect(validateContact(good).errors).toEqual({}));
  it("rejects bad input", () => {
    expect(Object.keys(validateContact(null).errors)).toHaveLength(4);
    expect(validateContact({ ...good, email: "nope" }).errors.email).toBeDefined();
    expect(validateContact({ ...good, subject: "a\r\nBcc: x" }).errors.subject).toBeDefined();
    expect(validateContact({ ...good, message: "x".repeat(3001) }).errors.message).toBeDefined();
  });
  it("rate limits within the window", () => {
    const allow = createRateLimiter(2, 1000);
    expect([allow("a", 0), allow("a", 1), allow("a", 2), allow("a", 1500)]).toEqual([true, true, false, true]);
  });
});

describe("signal processing", () => {
  it("takes the median", () => {
    expect(median([9, 1, 5])).toBe(5);
    expect(median([1, 3])).toBe(2);
  });
  it("changes state only after the hold time", () => {
    let s = debounce({ occupied: false, since: null }, true, 0, 4000);
    s = debounce(s, true, 3999, 4000);
    expect(s.occupied).toBe(false);
    expect(debounce(s, true, 4000, 4000).occupied).toBe(true);
    expect(debounce(s, false, 4000, 4000).since).toBeNull();
  });
  it("computes the divider", () => expect(dividerOutput(5, 1000, 2000)).toBeCloseTo(3.333, 2));
});
