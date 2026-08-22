export type TabId = "today" | "prep" | "drinks" | "rules";
export type PrepPane = "shop" | "saturday" | "sunday";
export type WeekId = "A" | "B" | "C";
export type Phase = "cleanse" | "green" | "protein";
export type CheckMap = Record<string, boolean>;
export type ShopGroup = "produce" | "dry" | "fridge" | "drinks" | "have";
export type Protein = "tuna" | "beef";

export type Meal = {
  slot: string;
  food: string;
  note?: string;
};

export type DayPlan = {
  day: number;
  weekday: string;
  meals: Meal[];
};

export type ShopItem = {
  id: string;
  name: string;
  qty: string;
  group: ShopGroup;
};

export type ShopList = {
  id: WeekId;
  title: string;
  when: string;
  covers: string;
  items: ShopItem[];
};

export type CookTask = {
  id: string;
  when: "saturday" | "sunday";
  title: string;
  detail: string;
  ingredients?: string[];
  steps?: string[];
};

export type CookBlock = {
  title: string;
  when: string;
  tasks: CookTask[];
};

export type SupplementWindow = {
  id: string;
  window: string;
  dose: string;
  with: string;
};

export type AppState = {
  day: number;
  tab: TabId;
  shopWeek: WeekId;
  cookWeek: WeekId;
  prepPane: PrepPane;
  checks: CheckMap;
};
