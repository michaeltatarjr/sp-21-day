import { describe, expect, it } from "vitest";
import {
  checkedCount,
  clampDay,
  cookFocus,
  mealsFor,
  nextSlotId,
  phaseFor,
  proteinPair,
  shopFocus,
  supplementWindows,
  toggleCheck,
  weekdayFor,
  weekForDay,
} from "./schedule";

describe("clampDay", () => {
  it("keeps program days in 1–21", () => {
    expect(clampDay(1)).toBe(1);
    expect(clampDay(21)).toBe(21);
    expect(clampDay(0)).toBe(1);
    expect(clampDay(99)).toBe(21);
    expect(clampDay("3")).toBe(1);
    expect(clampDay(2.5)).toBe(1);
  });
});

describe("phases", () => {
  it("maps cleanse, green food, and protein windows", () => {
    expect(phaseFor(1)).toBe("cleanse");
    expect(phaseFor(7)).toBe("cleanse");
    expect(phaseFor(8)).toBe("green");
    expect(phaseFor(10)).toBe("green");
    expect(phaseFor(11)).toBe("protein");
    expect(phaseFor(21)).toBe("protein");
  });

  it("aligns shop and cook weekends to Monday = Day 1", () => {
    expect(shopFocus(1)).toBe("A");
    expect(shopFocus(6)).toBe("B");
    expect(shopFocus(13)).toBe("C");
    expect(weekForDay(7)).toBe("A");
    expect(cookFocus(6)).toBe("B");
    expect(cookFocus(7)).toBe("B");
    expect(cookFocus(13)).toBe("C");
    expect(cookFocus(14)).toBe("C");
    expect(weekdayFor(1)).toBe("Monday");
    expect(weekdayFor(6)).toBe("Saturday");
  });
});

describe("supplements", () => {
  it("uses Cleanse three times a day on days 1–7", () => {
    const windows = supplementWindows(3);
    expect(windows.filter((item) => item.dose.includes("SP Cleanse")).length).toBe(3);
    expect(windows.some((item) => item.dose.includes("Green Food"))).toBe(false);
  });

  it("switches to Green Food twice a day from day 8", () => {
    const windows = supplementWindows(8);
    expect(windows.filter((item) => item.dose.includes("SP Green Food")).length).toBe(2);
    expect(windows.some((item) => item.dose.includes("SP Cleanse"))).toBe(false);
    expect(windows.find((item) => item.id === "evening")?.dose).toContain("Gastro-Fiber");
  });
});

describe("protein rotation", () => {
  it("keeps one tuna meal and one beef meal after day 10", () => {
    const pair = proteinPair(11);
    expect(new Set([pair.lunch, pair.dinner])).toEqual(new Set(["tuna", "beef"]));
    const day11 = mealsFor(11).map((item) => item.food).join(" ");
    expect(day11).toMatch(/tuna/i);
    expect(day11).toMatch(/beef/i);
    expect(mealsFor(4).map((item) => item.food).join(" ")).not.toMatch(/tuna|beef/i);
  });
});

describe("clock", () => {
  it("picks the next daily window from the hour", () => {
    expect(nextSlotId(6)).toBe("wake");
    expect(nextSlotId(9)).toBe("breakfast");
    expect(nextSlotId(12)).toBe("lunch");
    expect(nextSlotId(18)).toBe("dinner");
    expect(nextSlotId(21)).toBe("evening");
  });
});

describe("checks", () => {
  it("counts and toggles without mutating the previous map", () => {
    const prev = { a: true };
    const next = toggleCheck(prev, "b", true);
    expect(prev).toEqual({ a: true });
    expect(next).toEqual({ a: true, b: true });
    expect(checkedCount(next, ["a", "b", "c"])).toEqual({ done: 2, total: 3 });
  });
});
