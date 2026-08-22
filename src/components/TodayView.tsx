import type { CheckMap, PrepPane } from "../data/types";
import {
  checkedCount,
  dayPlan,
  nextAction,
  supplementWindows,
  weekendNote,
} from "../lib/schedule";
import { CheckRow } from "./CheckRow";

type TodayViewProps = {
  day: number;
  checks: CheckMap;
  onCheck: (id: string, checked: boolean) => void;
  onOpenPrep: (pane: PrepPane) => void;
};

function prepPaneForDay(day: number): PrepPane {
  if (day === 7 || day === 14) return "sunday";
  if (day === 6 || day === 13) return "saturday";
  return "shop";
}

export function TodayView({ day, checks, onCheck, onOpenPrep }: TodayViewProps) {
  const hour = new Date().getHours();
  const action = nextAction(day, hour);
  const windows = supplementWindows(day);
  const plan = dayPlan(day);
  const suppIds = windows.map((item) => `d${day}-${item.id}`);
  const progress = checkedCount(checks, suppIds);
  const weekend = weekendNote(day);
  const prepPane = prepPaneForDay(day);

  return (
    <section className="stack">
      <article className="callout">
        <h2>{action.title}</h2>
        <p>{action.body}</p>
      </article>

      <article className="callout">
        <h2>Meal prep</h2>
        <p>
          Saturday shopping lists and Sunday recipes live on the Prep tab — soup, roast veg, quinoa,
          dressings, chia cups, then beef and tuna from Week B on.
        </p>
        <button type="button" className="chip" onClick={() => onOpenPrep(prepPane)}>
          Open Prep
        </button>
      </article>

      {weekend ? (
        <article className="callout warn">
          <h2>Weekend task today</h2>
          <p>{weekend}</p>
          <button type="button" className="chip" onClick={() => onOpenPrep(prepPane)}>
            Open this weekend’s Prep
          </button>
        </article>
      ) : null}

      <div className="section-head">
        <h2>Supplements</h2>
        <p className="muted">
          {progress.done} of {progress.total}
        </p>
      </div>
      <p className="muted">
        Fiber is always empty-stomach and 2 hours from medications. Cleanse (Days 1–7) and Green Food
        (Days 8–21) can ride with a shake — not with lunch or dinner. Do not take capsules at bedtime.
      </p>
      <div className="stack tight">
        {windows.map((item) => (
          <CheckRow
            key={item.id}
            id={`d${day}-${item.id}`}
            label={`${item.window} — ${item.dose}`}
            detail={item.with}
            checked={checks[`d${day}-${item.id}`] === true}
            onChange={onCheck}
          />
        ))}
      </div>

      <div className="section-head">
        <h2>Meals · {plan.weekday}</h2>
      </div>
      <p className="muted">
        Vegetable servings about 2× fruit. Oils 4–7 teaspoons. 2–3 Dairy Free shakes (2 scoops each).
      </p>
      <ul className="meal-list">
        {plan.meals.map((meal, index) => (
          <li key={`${meal.slot}-${index}`}>
            <strong>{meal.slot}</strong>
            <span>{meal.food}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
