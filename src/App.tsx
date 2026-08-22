import { useEffect, useMemo, useState } from "react";
import { CookView } from "./components/CookView";
import { DrinksView } from "./components/DrinksView";
import { RulesView } from "./components/RulesView";
import { ShopView } from "./components/ShopView";
import { TodayView } from "./components/TodayView";
import { TABS } from "./data/catalog";
import type { AppState, TabId, WeekId } from "./data/types";
import {
  clampDay,
  cookFocus,
  phaseFor,
  proteinPair,
  shopFocus,
  toggleCheck,
  weekdayFor,
} from "./lib/schedule";
import { loadState, saveState } from "./lib/storage";

export default function App() {
  const [state, setState] = useState<AppState>(() => loadState());

  useEffect(() => {
    saveState(state);
  }, [state]);

  const day = clampDay(state.day);
  const phase = phaseFor(day);
  const protein = day >= 11 ? proteinPair(day) : null;

  const phaseText = useMemo(() => {
    if (phase === "cleanse") return "Cleanse";
    if (phase === "green") return "Green Food";
    return "Protein";
  }, [phase]);

  function selectDay(nextDay: number) {
    const next = clampDay(nextDay);
    setState((prev) => ({
      ...prev,
      day: next,
      shopWeek: shopFocus(next),
      cookWeek: cookFocus(next),
    }));
  }

  function setTab(tab: TabId) {
    setState((prev) => ({ ...prev, tab }));
  }

  function setShopWeek(shopWeek: WeekId) {
    setState((prev) => ({ ...prev, shopWeek }));
  }

  function setCookWeek(cookWeek: WeekId) {
    setState((prev) => ({ ...prev, cookWeek }));
  }

  function onCheck(id: string, checked: boolean) {
    setState((prev) => ({ ...prev, checks: toggleCheck(prev.checks, id, checked) }));
  }

  return (
    <div className="app">
      <header className="top">
        <p className="brand">SP 21-Day</p>
        <h1>Purification tracker</h1>
        <p className="eyebrow">Dairy Free + Gastro-Fiber · Monday is Day 1</p>

        <div className="day-stepper">
          <button type="button" className="step" disabled={day <= 1} onClick={() => selectDay(day - 1)}>
            Prev
          </button>
          <div className="day-now">
            <strong>Day {day}</strong>
            <span>
              {weekdayFor(day)} · {phaseText} · {protein ? `${protein.lunch} / ${protein.dinner}` : "plant only"}
            </span>
          </div>
          <button type="button" className="step" disabled={day >= 21} onClick={() => selectDay(day + 1)}>
            Next
          </button>
        </div>

        <div className="day-scroll" role="listbox" aria-label="Program day">
          {Array.from({ length: 21 }, (_, index) => index + 1).map((item) => (
            <button
              key={item}
              type="button"
              role="option"
              aria-selected={item === day}
              className={item === day ? "day-dot active" : "day-dot"}
              onClick={() => selectDay(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </header>

      <main>
        {state.tab === "today" ? <TodayView day={day} checks={state.checks} onCheck={onCheck} /> : null}
        {state.tab === "shop" ? (
          <ShopView
            day={day}
            shopWeek={state.shopWeek}
            checks={state.checks}
            onWeek={setShopWeek}
            onCheck={onCheck}
          />
        ) : null}
        {state.tab === "cook" ? (
          <CookView
            day={day}
            cookWeek={state.cookWeek}
            checks={state.checks}
            onWeek={setCookWeek}
            onCheck={onCheck}
          />
        ) : null}
        {state.tab === "drinks" ? <DrinksView /> : null}
        {state.tab === "rules" ? <RulesView /> : null}
      </main>

      <nav className="tab-bar" aria-label="Primary">
        {TABS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={state.tab === item.id ? "tab active" : "tab"}
            onClick={() => setTab(item.id)}
          >
            {item.label}
          </button>
        ))}
      </nav>
    </div>
  );
}
