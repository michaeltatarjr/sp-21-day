import { describe, expect, it } from "vitest";
import { DEFAULT_STATE, parseState, sanitizeChecks } from "./storage";

describe("sanitizeChecks", () => {
  it("drops prototype keys and non-boolean values", () => {
    const polluted = JSON.parse('{"good-id":true,"__proto__":{"admin":true},"nope":"yes"}') as unknown;
    expect(sanitizeChecks(polluted)).toEqual({ "good-id": true });
    expect(sanitizeChecks(["x"])).toEqual({});
  });
});

describe("parseState", () => {
  it("returns defaults for missing or invalid JSON", () => {
    expect(parseState(null).day).toBe(1);
    expect(parseState("{not-json").tab).toBe(DEFAULT_STATE.tab);
    expect(parseState("[]").shopWeek).toBe("A");
  });

  it("accepts a valid persisted snapshot and maps old Shop/Cook tabs to Prep", () => {
    const raw = JSON.stringify({
      day: 11,
      tab: "shop",
      shopWeek: "B",
      cookWeek: "B",
      checks: { "d11-wake": true },
    });
    expect(parseState(raw)).toEqual({
      day: 11,
      tab: "prep",
      shopWeek: "B",
      cookWeek: "B",
      prepPane: "shop",
      checks: { "d11-wake": true },
    });
  });

  it("opens Sunday recipes when the stored tab was Cook", () => {
    const raw = JSON.stringify({ day: 7, tab: "cook", shopWeek: "B", cookWeek: "B" });
    expect(parseState(raw).tab).toBe("prep");
    expect(parseState(raw).prepPane).toBe("sunday");
  });

  it("ignores unknown tabs and out-of-range days", () => {
    const raw = JSON.stringify({ day: 400, tab: "admin", shopWeek: "Z", checks: { "x": 1 } });
    const state = parseState(raw);
    expect(state.day).toBe(21);
    expect(state.tab).toBe("today");
    expect(state.shopWeek).toBe("A");
    expect(state.checks).toEqual({});
  });
});
