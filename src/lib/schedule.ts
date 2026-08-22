import type {
  CookBlock,
  DayPlan,
  Meal,
  Phase,
  Protein,
  ShopList,
  SupplementWindow,
  WeekId,
} from "../data/types";
import { COOK, PLANT_DAYS, SHOPS, WEEKDAYS } from "../data/catalog";

export function clampDay(value: unknown): number {
  if (typeof value !== "number" || !Number.isInteger(value)) {
    return 1;
  }
  return Math.min(21, Math.max(1, value));
}

export function phaseFor(day: number): Phase {
  if (day <= 7) return "cleanse";
  if (day <= 10) return "green";
  return "protein";
}

export function phaseLabel(day: number): string {
  if (day <= 7) return "Days 1–7 · SP Cleanse · plant only";
  if (day <= 10) return "Days 8–10 · SP Green Food · plant only";
  return "Days 11–21 · SP Green Food · tuna + beef";
}

export function weekForDay(day: number): WeekId {
  if (day <= 7) return "A";
  if (day <= 14) return "B";
  return "C";
}

export function shopFocus(day: number): WeekId {
  if (day <= 5) return "A";
  if (day <= 12) return "B";
  return "C";
}

export function cookFocus(day: number): WeekId {
  if (day <= 5) return "A";
  if (day <= 12) return "B";
  return "C";
}

export function weekdayFor(day: number): string {
  return WEEKDAYS[(day - 1) % 7];
}

export function proteinPair(day: number): { lunch: Protein; dinner: Protein } {
  return day % 2 === 1
    ? { lunch: "tuna", dinner: "beef" }
    : { lunch: "beef", dinner: "tuna" };
}

function tunaLine(style: "bowl" | "salad" | "boats"): string {
  const base =
    "3–5 oz canned tuna (water or olive-oil packed), olive oil, lemon, celery, herbs — no mayo";
  if (style === "bowl") {
    return `Tuna-avocado bowl: ${base}, mashed avocado, over mixed greens and leftover roasted veg`;
  }
  if (style === "boats") {
    return `Tuna lettuce boats: ${base}, diced cucumber, served in romaine leaves`;
  }
  return `Tuna salad plate: ${base}, over arugula with tomato, cucumber, and lemon-herb dressing`;
}

function beefLine(style: "skillet" | "salad" | "boats"): string {
  const base = "3–5 oz grass-fed beef (batch-cooked, no breadcrumbs or egg)";
  if (style === "skillet") {
    return `Beef skillet: ${base} reheated with onion, pepper, and zucchini; large side salad`;
  }
  if (style === "boats") {
    return `Beef lettuce boats: ${base} with sautéed onion and cumin, romaine cups, salsa of tomato-onion-cilantro-lime`;
  }
  return `Warm beef salad: ${base} over greens with roasted veg, olive oil, and lemon`;
}

export function mealsFor(day: number): Meal[] {
  if (day <= 10) {
    return PLANT_DAYS[day] ?? [];
  }
  const pair = proteinPair(day);
  const tunaStyles: Array<"bowl" | "salad" | "boats"> = ["bowl", "salad", "boats"];
  const beefStyles: Array<"skillet" | "salad" | "boats"> = ["skillet", "salad", "boats"];
  const tunaStyle = tunaStyles[day % 3];
  const beefStyle = beefStyles[day % 3];
  const lunch = pair.lunch === "tuna" ? tunaLine(tunaStyle) : beefLine(beefStyle);
  const dinner = pair.dinner === "tuna" ? tunaLine(tunaStyle) : beefLine(beefStyle);
  const breakfast =
    day % 2 === 0
      ? "Shake — 2 scoops DF, berries, spinach, flax oil, water"
      : "Shake — 2 scoops DF, banana coin, cinnamon, coconut milk, water";

  const extras: Meal[] = [];
  if (day === 13) {
    extras.push({
      slot: "Weekend",
      food: "Shop C Saturday if Day 1 was Monday — restock produce for the last week.",
    });
  }
  if (day === 14) {
    extras.push({
      slot: "Weekend",
      food: "Cook C Sunday afternoon: new soup, roast veg, next beef batch, remaining tuna portions.",
    });
  }

  return [
    { slot: "Breakfast", food: breakfast },
    { slot: "Snack", food: "Apple or carrots + 1–1.5 Tbsp seeds" },
    { slot: "Lunch", food: lunch },
    { slot: "Snack", food: "Raw veg or leftover kale chips. Optional third shake if hungry." },
    { slot: "Dinner", food: dinner },
    ...extras,
  ];
}

export function dayPlan(day: number): DayPlan {
  return { day, weekday: weekdayFor(day), meals: mealsFor(day) };
}

export function supplementWindows(day: number): SupplementWindow[] {
  const gf = "Gastro-Fiber 3 capsules (empty stomach, 2 hours from medications)";
  if (day <= 7) {
    return [
      { id: "wake", window: "Wake", dose: `${gf} + SP Cleanse 7 capsules`, with: "Water only" },
      {
        id: "breakfast",
        window: "Breakfast",
        dose: "SP Complete Dairy Free shake — 2 rounded scoops (or eat food and shake mid-morning)",
        with: "Cleanse may be taken with the shake instead of at wake",
      },
      { id: "mid", window: "Mid-morning", dose: "Shake if breakfast was food", with: "2–3 shakes total today" },
      { id: "lunch", window: "Lunch", dose: "No supplements with this meal", with: "Food only" },
      {
        id: "afternoon",
        window: "Afternoon empty",
        dose: `${gf} + SP Cleanse 7 capsules`,
        with: "Water or a shake — not with lunch/dinner",
      },
      { id: "dinner", window: "Dinner", dose: "No supplements with this meal", with: "Food only" },
      { id: "evening", window: "Evening empty", dose: `${gf} + SP Cleanse 7 capsules`, with: "Not at bedtime" },
    ];
  }
  return [
    { id: "wake", window: "Wake", dose: `${gf} + SP Green Food 5 capsules`, with: "Water only" },
    {
      id: "breakfast",
      window: "Breakfast",
      dose: "SP Complete Dairy Free shake — 2 rounded scoops (or eat food and shake mid-morning)",
      with: "Green Food may be taken with the shake instead of at wake",
    },
    { id: "mid", window: "Mid-morning", dose: "Shake if breakfast was food", with: "2–3 shakes total today" },
    { id: "lunch", window: "Lunch", dose: "No supplements with this meal", with: "Food only" },
    {
      id: "afternoon",
      window: "Afternoon empty",
      dose: `${gf} + SP Green Food 5 capsules`,
      with: "Water or a shake — Green Food is 2x/day",
    },
    { id: "dinner", window: "Dinner", dose: "No supplements with this meal", with: "Food only" },
    { id: "evening", window: "Evening empty", dose: gf, with: "Fiber only tonight. Not at bedtime." },
  ];
}

export function nextSlotId(hour: number): string {
  if (hour < 8) return "wake";
  if (hour < 10) return "breakfast";
  if (hour < 12) return "mid";
  if (hour < 14) return "lunch";
  if (hour < 17) return "afternoon";
  if (hour < 20) return "dinner";
  return "evening";
}

export function nextAction(day: number, hour: number): { title: string; body: string } {
  const slot = nextSlotId(hour);
  const windows = supplementWindows(day);
  const current = windows.find((item) => item.id === slot) ?? windows[0];
  const meals = mealsFor(day);
  const meal = meals.find((item) => {
    if (slot === "breakfast") return item.slot === "Breakfast";
    if (slot === "lunch") return item.slot === "Lunch";
    if (slot === "dinner") return item.slot === "Dinner";
    return false;
  });

  if (slot === "wake" || slot === "afternoon" || slot === "evening" || slot === "mid") {
    return { title: `Next: ${current.window}`, body: `${current.dose}. ${current.with}.` };
  }
  return {
    title: `Next: ${current.window}`,
    body: meal ? meal.food : current.dose,
  };
}

export function weekendNote(day: number): string | null {
  if (day === 1) {
    return "If you have not shopped and cooked yet, do Shop A and Cook A before you start swallowing Cleanse.";
  }
  if (day === 6) return "Saturday shop day (Shop B) if you started Monday.";
  if (day === 7) return "Sunday cook day (Cook B) if you started Monday. First beef/tuna prep.";
  if (day === 13) return "Saturday shop day (Shop C) if you started Monday.";
  if (day === 14) return "Sunday cook day (Cook C) if you started Monday.";
  return null;
}

export function shopList(week: WeekId): ShopList {
  return SHOPS.find((item) => item.id === week) ?? SHOPS[0];
}

export function cookBlock(week: WeekId): CookBlock {
  return COOK[week];
}

export function checkedCount(
  checks: Record<string, boolean>,
  ids: string[],
): { done: number; total: number } {
  return {
    total: ids.length,
    done: ids.filter((id) => checks[id] === true).length,
  };
}

export function toggleCheck(
  prev: Record<string, boolean>,
  id: string,
  value: boolean,
): Record<string, boolean> {
  return { ...prev, [id]: value };
}
