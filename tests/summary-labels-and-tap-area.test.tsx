import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import Home from "../app/(ko)/page";
import { LABEL_CLOSE } from "../app/emotion-app";
import { ko } from "../lib/i18n/messages.ko";
import { getStorageKeys } from "../lib/storage";
import type { EmotionSession } from "../lib/session-types";

/**
 * 2026-12-04 check: on the closing pad the labels 「빠른 확인」 and 「자세히 본 뒤」
 * sat on top of each other (「자세히본 뒤」) whenever the quick spot was left where
 * it was, as 2단계 allows. Spots at about the same height now get their labels
 * moved apart. The header's 도움 (29px wide at 390px) and the helpline numbers in
 * the closing sentence (109 at 23 x 20px) now have at least 44 x 44px to press,
 * with the text and line spacing unchanged. jsdom has no layout, so the classes
 * and the stylesheet are checked here and the sizes are measured on the preview.
 */
const record = (quick: { valence: number; activation: number }, deep: { valence: number; activation: number }): EmotionSession => ({
  id: "labels", createdAt: "2026-12-04T02:00:00.000Z", completedAt: "2026-12-04T02:10:00.000Z", status: "completed",
  stage: "summary", entry: "quick", locale: "ko",
  quickCheck: { affect: quick, candidatePool: [], selected: [{ label: "짜증", source: "suggested" }] },
  deepReflection: { startedAt: "2026-12-04T02:02:00.000Z", body: [], concerns: [], emotionCandidates: [], affect: deep, outcome: { clarity: "clearer", usefulness: "helpful" } },
});

const labelsOf = (session: EmotionSession) => {
  window.localStorage.setItem(getStorageKeys().COMPLETED_KEY, JSON.stringify([session]));
  render(<Home />);
  fireEvent.click(screen.getByRole("button", { name: ko.landing.records }));
  fireEvent.click(document.getElementById(`record-${session.id}`)!);
  const [quick, deep] = [...document.querySelectorAll(".mini-pad .mini-label")] as HTMLElement[];
  expect([quick.textContent, deep.textContent]).toEqual([ko.recordDetail.quickAffect, ko.recordDetail.deepAffect]);
  return { quick: quick.className, deep: deep.className };
};

const css = readFileSync(join(__dirname, "../app/globals.css"), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
const rule = (selector: string) => {
  const found = css.split("}").find((block) => block.split("{")[0].split(",").map((s) => s.trim()).includes(selector));
  expect(found, selector).toBeTruthy();
  return found!.split("{")[1];
};

describe("the two labels on the closing pad", () => {
  beforeEach(() => window.localStorage.clear());
  afterEach(cleanup);

  it("move apart when the spot was left where it was: the quick one up, the later one down", () => {
    const spot = { valence: 0.3, activation: 0.6 };
    expect(labelsOf(record(spot, spot))).toEqual({ quick: "mini-label nudge-up", deep: "mini-label nudge-down" });
  });

  it("move apart when the spots are close in height, the higher spot's label going up", () => {
    expect(labelsOf(record({ valence: 0.7, activation: 0.5 }, { valence: 0.75, activation: 0.55 })))
      .toEqual({ quick: "mini-label to-left nudge-down", deep: "mini-label to-left nudge-up" });
  });

  it("stay beside their spots when the spots are far apart in height", () => {
    expect(labelsOf(record({ valence: 0.2, activation: 0.8 }, { valence: 0.3, activation: 0.8 - LABEL_CLOSE - 0.01 })))
      .toEqual({ quick: "mini-label", deep: "mini-label" });
  });

  it("are moved far enough that two 13px labels never meet", () => {
    const up = parseFloat(rule(".mini-label.nudge-up").match(/--nudge:\s*(-?[\d.]+)px/)![1]);
    const down = parseFloat(rule(".mini-label.nudge-down").match(/--nudge:\s*(-?[\d.]+)px/)![1]);
    expect(down - up).toBeGreaterThanOrEqual(13 + 2);
    // both directions of the label keep the move
    expect(rule(".mini-label")).toContain("var(--nudge)");
    expect(rule(".mini-label.to-left")).toContain("var(--nudge)");
  });
});

describe("what to press in a crisis", () => {
  it("gives the header's 도움 and the helpline numbers at least 44 x 44px, without touching the text", () => {
    for (const selector of [".result-help a::after", ".help-button::after"]) {
      const body = rule(selector);
      expect(body).toMatch(/width:\s*max\(100%,\s*44px\)/);
      expect(body).toMatch(/height:\s*max\(100%,\s*44px\)/);
      expect(body).toContain("position: absolute");
    }
    expect(rule(".result-help a")).toBeTruthy();
    // the sentence keeps its size and spacing
    expect(rule(".result-help")).toContain("font-size: var(--t-small); line-height: 1.6");
  });
});
