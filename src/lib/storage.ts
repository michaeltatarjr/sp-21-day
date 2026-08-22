import type { AppState, CheckMap, PrepPane, TabId, WeekId } from "../data/types";
import { clampDay } from "./schedule";

export const STORAGE_KEY = "sp-21-day:v1";
const CHECK_ID = /^[a-z0-9-]+$/i;
const TABS: TabId[] = ["today", "prep", "drinks", "rules"];
const WEEKS: WeekId[] = ["A", "B", "C"];
const PREP_PANES: PrepPane[] = ["shop", "saturday", "sunday"];

export const DEFAULT_STATE: AppState = {
  day: 1,
  tab: "today",
  shopWeek: "A",
  cookWeek: "A",
  prepPane: "shop",
  checks: {},
};

function isTab(value: unknown): value is TabId {
  return typeof value === "string" && (TABS as string[]).includes(value);
}

function migrateTab(value: unknown): TabId {
  if (value === "shop" || value === "cook") {
    return "prep";
  }
  return isTab(value) ? value : DEFAULT_STATE.tab;
}

function isWeek(value: unknown): value is WeekId {
  return typeof value === "string" && (WEEKS as string[]).includes(value);
}

function isPrepPane(value: unknown): value is PrepPane {
  return typeof value === "string" && (PREP_PANES as string[]).includes(value);
}

export function sanitizeChecks(value: unknown): CheckMap {
  if (value === null || typeof value !== "object" || Array.isArray(value)) {
    return {};
  }
  const source = value as Record<string, unknown>;
  const next: CheckMap = {};
  for (const key of Object.keys(source)) {
    if (key === "__proto__" || key === "constructor" || key === "prototype") {
      continue;
    }
    if (!CHECK_ID.test(key)) {
      continue;
    }
    if (source[key] === true) {
      next[key] = true;
    }
  }
  return next;
}

export function parseState(raw: string | null): AppState {
  if (!raw) {
    return { ...DEFAULT_STATE, checks: {} };
  }
  try {
    const parsed: unknown = JSON.parse(raw);
    if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
      return { ...DEFAULT_STATE, checks: {} };
    }
    const record = parsed as Record<string, unknown>;
    return {
      day: clampDay(record.day),
      tab: migrateTab(record.tab),
      shopWeek: isWeek(record.shopWeek) ? record.shopWeek : DEFAULT_STATE.shopWeek,
      cookWeek: isWeek(record.cookWeek) ? record.cookWeek : DEFAULT_STATE.cookWeek,
      prepPane: isPrepPane(record.prepPane)
        ? record.prepPane
        : record.tab === "cook"
          ? "sunday"
          : DEFAULT_STATE.prepPane,
      checks: sanitizeChecks(record.checks),
    };
  } catch {
    return { ...DEFAULT_STATE, checks: {} };
  }
}

export function loadState(): AppState {
  try {
    return parseState(window.localStorage.getItem(STORAGE_KEY));
  } catch {
    return { ...DEFAULT_STATE, checks: {} };
  }
}

export function saveState(state: AppState): void {
  try {
    const payload = JSON.stringify({
      day: clampDay(state.day),
      tab: migrateTab(state.tab),
      shopWeek: isWeek(state.shopWeek) ? state.shopWeek : DEFAULT_STATE.shopWeek,
      cookWeek: isWeek(state.cookWeek) ? state.cookWeek : DEFAULT_STATE.cookWeek,
      prepPane: isPrepPane(state.prepPane) ? state.prepPane : DEFAULT_STATE.prepPane,
      checks: sanitizeChecks(state.checks),
    });
    window.localStorage.setItem(STORAGE_KEY, payload);
  } catch {
    // Quota or private-mode failures should not crash the UI.
  }
}
