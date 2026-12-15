// @vitest-environment node
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

/**
 * Contrast floors for the whole palette, computed from the token values in
 * app/globals.css for both themes (PRODUCT_SPEC §19): text 4.5:1, control
 * edges, the focus ring and the selected edge 3:1. Whoever changes a colour
 * later gets a failing test, not a quiet regression.
 */
const css = readFileSync(join(__dirname, "../app/globals.css"), "utf8");

const block = (start: number) => css.slice(css.indexOf("{", start) + 1, css.indexOf("}", start));
const lightBlock = block(css.indexOf(":root"));
const darkStart = css.indexOf("@media (prefers-color-scheme: dark)");
const darkBlock = block(css.indexOf(":root", darkStart));

const tokensOf = (source: string) =>
  Object.fromEntries([...source.matchAll(/--([\w-]+):\s*(#[0-9a-fA-F]{6})\b/g)].map((match) => [match[1], match[2]]));
// the visitor's paper colours (2026-11-13): each set is the light tokens with its own values over them
const pickBlock = (name: string) => block(css.indexOf(`:root[data-ground-pick="${name}"]`));
const light = tokensOf(lightBlock);
const themes = {
  light,
  dark: tokensOf(darkBlock),
  "light, sage": { ...light, ...tokensOf(pickBlock("sage")) },
  "light, blush": { ...light, ...tokensOf(pickBlock("blush")) },
  "light, lilac": { ...light, ...tokensOf(pickBlock("lilac")) },
};

const luminance = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a: string, b: string) => {
  const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};

/** [foreground token, background token, where it is used] */
const TEXT: [string, string, string][] = [
  ["ink", "paper", "body text"],
  ["ink", "card", "text on cards, inputs and choices"],
  ["ink", "warm", "the example zone and asides"],
  ["ink", "accent-subtle", "hover and step notes"],
  ["muted", "paper", "secondary text and the eyebrow"],
  ["muted", "card", "secondary text on cards"],
  ["muted", "warm", "the provisional note"],
  ["accent-ink", "paper", "accent text: disclosure titles, labels, links"],
  ["accent-ink", "card", "accent text on cards"],
  ["on-accent", "accent", "the main button"],
  ["on-accent", "accent-hover", "the main button on hover"],
  ["on-accent", "accent-press", "the main button pressed"],
  ["on-accent", "accent-soft", "a selected choice"],
  ["check", "accent-soft", "the ✓ on a selected choice"],
  ["ink", "badge", "badge text"],
  ["site-ink", "paper", "the homepage frame: logo and footer links"],
  ["site-muted", "paper", "the homepage frame: menu and footer text"],
  ["site-hover", "paper", "the homepage frame: a hovered link"],
  // tones per step (option B, 2026-10-19)
  ["ink", "tone-blue-paper", "body text on the blue step"],
  ["ink", "tone-blue-card", "card text on the blue step"],
  ["muted", "tone-blue-paper", "secondary text on the blue step"],
  ["muted", "tone-blue-card", "secondary text on blue cards"],
  ["accent-ink", "tone-blue-paper", "accent text on the blue step"],
  ["ink", "tone-lilac-paper", "body text on the lilac step"],
  ["ink", "tone-lilac-card", "card text on the lilac step"],
  ["muted", "tone-lilac-paper", "secondary text on the lilac step"],
  ["muted", "tone-lilac-card", "secondary text on lilac cards"],
  ["accent-ink", "tone-lilac-paper", "accent text on the lilac step"],
  ["ink", "tone-mint-paper", "body text on the mint step"],
  ["ink", "tone-mint-card", "card text on the mint step"],
  ["muted", "tone-mint-paper", "secondary text on the mint step"],
  ["muted", "tone-mint-card", "secondary text on mint cards"],
  ["accent-ink", "tone-mint-paper", "accent text on the mint step"],
  ["ink", "tone-peach-paper", "body text on the peach step"],
  ["ink", "tone-peach-card", "card text on the peach step"],
  ["muted", "tone-peach-paper", "secondary text on the peach step"],
  ["muted", "tone-peach-card", "secondary text on peach cards"],
  ["accent-ink", "tone-peach-paper", "accent text on the peach step"],
  ["ink", "tone-butter-paper", "body text on the butter step"],
  ["ink", "tone-butter-card", "card text on the butter step"],
  ["muted", "tone-butter-paper", "secondary text on the butter step"],
  ["muted", "tone-butter-card", "secondary text on butter cards"],
  ["accent-ink", "tone-butter-paper", "accent text on the butter step"],
  ["ink", "tone-mist-paper", "body text on the mist step"],
  ["ink", "tone-mist-card", "card text on the mist step"],
  ["muted", "tone-mist-paper", "secondary text on the mist step"],
  ["muted", "tone-mist-card", "secondary text on mist cards"],
  ["accent-ink", "tone-mist-paper", "accent text on the mist step"],
  ["site-ink", "tone-blue-paper", "the homepage frame on the landing wash, top"],
  ["site-muted", "tone-peach-paper", "the homepage frame on the landing wash, bottom"],
];

const EDGES: [string, string, string][] = [
  ["accent-ink", "paper", "focus ring"],
  ["accent-ink", "card", "focus ring on cards"],
  ["accent-soft", "paper", "a selected choice against the page"],
  ["accent-soft", "card", "a selected choice against a card"],
  ["line-strong", "paper", "control borders"],
  ["line-strong", "card", "control borders on cards"],
  ["accent", "paper", "the main button against the page"],
  ["accent", "card", "the affect dot on the pad"],
  ["line-strong", "tone-blue-paper", "control borders on the blue step"],
  ["line-strong", "tone-blue-card", "control borders on blue cards"],
  ["accent", "tone-blue-card", "the affect dot on a blue pad"],
  ["line-strong", "tone-lilac-paper", "control borders on the lilac step"],
  ["line-strong", "tone-lilac-card", "control borders on lilac cards"],
  ["accent", "tone-lilac-card", "the affect dot on a lilac pad"],
  ["line-strong", "tone-mint-paper", "control borders on the mint step"],
  ["line-strong", "tone-mint-card", "control borders on mint cards"],
  ["accent", "tone-mint-card", "the affect dot on a mint pad"],
  ["line-strong", "tone-peach-paper", "control borders on the peach step"],
  ["line-strong", "tone-peach-card", "control borders on peach cards"],
  ["accent", "tone-peach-card", "the affect dot on a peach pad"],
  ["line-strong", "tone-butter-paper", "control borders on the butter step"],
  ["line-strong", "tone-butter-card", "control borders on butter cards"],
  ["accent", "tone-butter-card", "the affect dot on a butter pad"],
  ["line-strong", "tone-mist-paper", "control borders on the mist step"],
  ["line-strong", "tone-mist-card", "control borders on mist cards"],
  ["accent", "tone-mist-card", "the affect dot on a mist pad"],
  // the source bands on a record's lines (2026-10-30)
  ["source-mine", "card", "the band of what the person picked or wrote"],
  ["source-mine", "paper", "the legend band of what the person picked or wrote"],
  ["source-app", "card", "the band of what the app worked out"],
  ["source-app", "paper", "the legend band of what the app worked out"],
  ["source-later", "card", "the band of what was added later"],
  ["source-later", "paper", "the legend band of what was added later"],
];

describe.each(Object.entries(themes))("%s theme", (_name, tokens) => {
  it.each(TEXT)("%s on %s reaches 4.5:1 (%s)", (fg, bg) => {
    expect(tokens[fg], fg).toBeDefined();
    expect(tokens[bg], bg).toBeDefined();
    expect(ratio(tokens[fg], tokens[bg])).toBeGreaterThanOrEqual(4.5);
  });

  it.each(EDGES)("%s on %s reaches 3:1 (%s)", (fg, bg) => {
    expect(ratio(tokens[fg], tokens[bg])).toBeGreaterThanOrEqual(3);
  });
});

const upper = (tokens: Record<string, string>) => Object.fromEntries(Object.entries(tokens).map(([k, v]) => [k, v.toUpperCase()]));

describe("settled values (owner's choices, 2026-10-12; light blue moved 2026-11-13)", () => {
  it("uses the light blue palette with a coral point, exactly as settled", () => {
    expect(upper(themes.light)).toMatchObject({
      // the default blue of the four pickable sets (owner's mock-ups, 2026-11-13; was #E0E8FF paper and #2543D1 accent)
      paper: "#E5EAF4", card: "#F6F8FC", accent: "#4A5C9A", "on-accent": "#FFFFFF", ink: "#1B2340",
      muted: "#47506E", line: "#C5CEE3", "pick-underline": "#FF7A52",
    });
    expect(upper(themes.dark)).toMatchObject({
      paper: "#0F1633", card: "#192250", accent: "#8CA2FF", "on-accent": "#0F1633", ink: "#EEF1FF",
      muted: "#A9B4E6", line: "#2E3B7A", "pick-underline": "#FF8A66",
    });
    expect(css).not.toMatch(/#FFFDF6|#2C3A33/i);
  });

  it("fills a selected choice with the blue and writes its text in --on-accent", () => {
    for (const selector of [".chip.selected", ".choice-list button.selected", ".segmented button.selected", ".quick-option-row .secondary-button.selected"]) {
      const at = css.indexOf(selector);
      const body = css.slice(css.indexOf("{", at), css.indexOf("}", at));
      expect(body, selector).toMatch(/background: var\(--accent-soft\)/);
      expect(body, selector).toMatch(/color: var\(--on-accent\)/);
      expect(body, selector).toMatch(/0 3px 0 var\(--pick-underline\)/);
    }
  });

  it("writes input placeholders in --muted, not the browser grey (#757575 was 4.32:1 on --card, 3.35:1 in dark; 2026-12-16)", () => {
    const rule = css.match(/\.text-input::placeholder, \.text-area::placeholder \{([^}]*)\}/)?.[1] ?? "";
    expect(rule).toMatch(/color: var\(--muted\)/);
    expect(rule).toMatch(/opacity: 1/);
  });

  it("uses coral in one place only: the line under a selected choice", () => {
    expect(themes.light.dot).toBeUndefined();
    expect(themes.dark.dot).toBeUndefined();
    expect(css).not.toMatch(/var\(--dot\)/);
    // option B (owner, 2026-10-19) allows a small colour dot, but only before fold titles
    const dotted = [...css.replace(/\/\*[\s\S]*?\*\//g, "").matchAll(/([^{}]*::before[^{]*)\{[^}]*border-radius: 50%/g)].map((m) => m[1].trim());
    for (const selector of dotted) expect(selector).toMatch(/^(\.why|\.about-fold)[^,]*> summary::before(, \.about-fold > summary::before)?$/);
    // the coral values appear only as --pick-underline, once per theme
    const coral = [themes.light["pick-underline"], themes.dark["pick-underline"]];
    for (const hex of new Set(coral)) {
      const defined = [...css.matchAll(new RegExp(`--([\\w-]+):\\s*${hex}`, "gi"))].map((m) => m[1]);
      expect(new Set(defined)).toEqual(new Set(["pick-underline"]));
    }
    // and that token is used only as the 3px line under the four selected styles
    const uses = [...css.matchAll(/([^{}]*)\{[^}]*var\(--pick-underline\)/g)].map((m) => m[1].trim());
    expect(uses).toHaveLength(4);
    for (const selector of uses) expect(selector).toMatch(/\.selected$/);
    expect(css.match(/var\(--pick-underline\)/g)).toHaveLength(4);
    expect(css.match(/0 3px 0 var\(--pick-underline\)/g)).toHaveLength(4);
  });

  it("keeps the basis band neutral: card fill, light border, muted text, no blue or coral", () => {
    const at = css.indexOf(".step-basis {");
    expect(at).toBeGreaterThan(0);
    const body = css.slice(css.indexOf("{", at), css.indexOf("}", at));
    expect(body).toMatch(/background: var\(--card\)/);
    expect(body).toMatch(/border: 1px solid var\(--line\)/);
    expect(body).toMatch(/color: var\(--muted\)/);
    expect(body).not.toMatch(/--accent|--pick-underline|--on-accent|--check/);
  });

  it("keeps the homepage's own frame colours, in light and in dark", () => {
    expect(upper(themes.light)).toMatchObject({ "site-ink": "#1E271F", "site-muted": "#46513F", "site-line": "#B2C4AC", "site-hover": "#984024" });
    expect(upper(themes.dark)).toMatchObject({ "site-ink": "#E8EEF5", "site-muted": "#98A5B6", "site-line": "#2A3441", "site-hover": "#FF8A63" });
    const frame = css.slice(css.indexOf(".site-header {"), css.indexOf(".skip-link {"));
    expect(frame).not.toMatch(/var\(--(ink|muted|line|line-strong|accent-ink)\)/);
  });

  it("draws the dark pad's centre lines at 3:1 or more against the whole pad", () => {
    expect(ratio(themes.dark.axis, themes.dark.card)).toBeGreaterThanOrEqual(3);
    expect(ratio(themes.dark.axis, themes.dark.paper)).toBeGreaterThanOrEqual(3);
    expect(css).toMatch(/\.affect-grid::before, \.affect-grid::after \{[^}]*background: var\(--axis\)/);
  });

  it("keeps the light pad's centre lines as they were", () => {
    expect(themes.light.axis.toUpperCase()).toBe(themes.light.line.toUpperCase());
  });
});

describe("palette structure", () => {
  it("defines every light colour token again for dark, so dark never falls back to a light value", () => {
    expect(darkStart).toBeGreaterThan(0);
    const light = Object.keys(themes.light).sort();
    expect(light.length).toBeGreaterThanOrEqual(15);
    expect(Object.keys(themes.dark).sort()).toEqual(light);
  });

  it("writes no colour outside the token blocks", () => {
    const outside = ["sage", "blush", "lilac"].reduce((rest, name) => rest.replace(pickBlock(name), ""), css.replace(lightBlock, "").replace(darkBlock, ""))
      .replace(/\/\*[\s\S]*?\*\//g, "");
    // colour keywords only: `white-space` is a property, not a colour
    expect(outside.match(/#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(|(?<![-\w])(?:white|black)(?![-\w])/g) ?? []).toEqual([]);
  });

  it("no longer uses the fluorescent green anywhere", () => {
    expect(css).not.toMatch(/#B4FF00/i);
  });

  it("marks a selected choice with an inner ring as well as colour", () => {
    for (const selector of [".chip.selected", ".choice-list button.selected", ".segmented button.selected", ".quick-option-row .secondary-button.selected"]) {
      const at = css.indexOf(selector);
      expect(at, selector).toBeGreaterThan(0);
      const body = css.slice(css.indexOf("{", at), css.indexOf("}", at));
      expect(body, selector).toMatch(/box-shadow: inset 0 0 0 1px var\(--accent-ink\)/);
    }
  });
});

describe("the ✓ on a selected segmented choice", () => {
  // The question label in .segmented is a bare <span>, and so is the ✓ inside each button.
  // A descendant rule (.segmented span) outranked .choice-mark and drew the ✓ in --muted on
  // the selected fill (1.12:1 light, 1.19:1 dark). Only the direct child may take --muted.
  it("keeps the muted colour on the question label only", () => {
    expect(css).not.toMatch(/\.segmented span\s*\{/);
    expect(css).toMatch(/\.segmented > span\s*\{\s*color: var\(--muted\)/);
  });
  it("draws the ✓ itself at 4.5:1 or more on the selected fill, in both themes", () => {
    for (const tokens of Object.values(themes)) {
      expect(ratio(tokens["check"], tokens["accent-soft"])).toBeGreaterThanOrEqual(4.5);
    }
  });
});
