import { GROUP_LABEL } from "../data/catalog";
import type { CheckMap, CookTask, PrepPane, ShopGroup, WeekId } from "../data/types";
import { checkedCount, cookBlock, cookFocus, shopFocus, shopList } from "../lib/schedule";
import { CheckRow } from "./CheckRow";

const GROUPS: ShopGroup[] = ["produce", "dry", "fridge", "drinks", "have"];
const PANES: { id: PrepPane; label: string }[] = [
  { id: "shop", label: "Shop" },
  { id: "saturday", label: "Saturday" },
  { id: "sunday", label: "Sunday" },
];
const WEEKS: WeekId[] = ["A", "B", "C"];

type PrepViewProps = {
  day: number;
  week: WeekId;
  pane: PrepPane;
  checks: CheckMap;
  onWeek: (week: WeekId) => void;
  onPane: (pane: PrepPane) => void;
  onCheck: (id: string, checked: boolean) => void;
};

export function PrepView({ day, week, pane, checks, onWeek, onPane, onCheck }: PrepViewProps) {
  const list = shopList(week);
  const block = cookBlock(week);
  const shopIds = list.items.map((item) => item.id);
  const cookIds = block.tasks.map((task) => task.id);
  const shopProgress = checkedCount(checks, shopIds);
  const cookProgress = checkedCount(checks, cookIds);
  const suggestedShop = shopFocus(day);
  const suggestedCook = cookFocus(day);
  const dayTasks = block.tasks.filter((task) => task.when === pane);
  const dayProgress = checkedCount(
    checks,
    dayTasks.map((task) => task.id),
  );

  return (
    <section className="stack">
      <article className="callout">
        <h2>Shop Saturday, cook Sunday</h2>
        <p>
          Week A is the weekend before Day 1. Week B is Days 6–7. Week C is Days 13–14. Tuna and
          grass-fed beef stay in “already have.” Store cooked food in glass — do not heat plastic.
        </p>
      </article>

      <p className="muted">
        Day {day} lines up with Shop {suggestedShop} and Cook {suggestedCook}. You are viewing Week{" "}
        {week}.
      </p>

      <div className="chip-row" role="group" aria-label="Prep week">
        {WEEKS.map((id) => (
          <button
            key={id}
            type="button"
            className={id === week ? "chip active" : "chip"}
            onClick={() => onWeek(id)}
          >
            Week {id}
          </button>
        ))}
      </div>

      <div className="chip-row" role="tablist" aria-label="Prep section">
        {PANES.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={item.id === pane}
            className={item.id === pane ? "chip active" : "chip"}
            onClick={() => onPane(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      {pane === "shop" ? (
        <>
          <div className="section-head">
            <h2>{list.title}</h2>
            <p className="muted">
              {shopProgress.done} of {shopProgress.total}
            </p>
          </div>
          <p className="muted">
            {list.when}. {list.covers}
          </p>
          {GROUPS.map((group) => {
            const items = list.items.filter((item) => item.group === group);
            return (
              <div key={group} className="stack tight">
                <h3>{GROUP_LABEL[group]}</h3>
                {items.map((item) => (
                  <CheckRow
                    key={item.id}
                    id={item.id}
                    label={`${item.name} — ${item.qty}`}
                    checked={checks[item.id] === true}
                    onChange={onCheck}
                  />
                ))}
              </div>
            );
          })}
        </>
      ) : (
        <>
          <div className="section-head">
            <h2>
              {pane === "saturday" ? "Saturday light prep" : "Sunday afternoon cook"} · Week {week}
            </h2>
            <p className="muted">
              {dayProgress.done} of {dayProgress.total} · cook {cookProgress.done}/{cookProgress.total}
            </p>
          </div>
          <p className="muted">{block.when}</p>
          <div className="stack">
            {dayTasks.map((task) => (
              <RecipeCard
                key={task.id}
                task={task}
                checked={checks[task.id] === true}
                onCheck={onCheck}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}

type RecipeCardProps = {
  task: CookTask;
  checked: boolean;
  onCheck: (id: string, checked: boolean) => void;
};

function RecipeCard({ task, checked, onCheck }: RecipeCardProps) {
  return (
    <article className={checked ? "recipe-card done" : "recipe-card"}>
      <CheckRow
        id={task.id}
        label={task.title}
        detail={task.detail}
        checked={checked}
        onChange={onCheck}
      />
      {task.ingredients && task.ingredients.length > 0 ? (
        <div className="recipe-block">
          <h3>Ingredients</h3>
          <ul>
            {task.ingredients.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ) : null}
      {task.steps && task.steps.length > 0 ? (
        <div className="recipe-block">
          <h3>Steps</h3>
          <ol>
            {task.steps.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        </div>
      ) : null}
    </article>
  );
}
