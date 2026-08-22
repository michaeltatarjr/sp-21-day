import { COOK } from "../data/catalog";
import type { CheckMap, WeekId } from "../data/types";
import { checkedCount, cookBlock, cookFocus } from "../lib/schedule";
import { CheckRow } from "./CheckRow";

type CookViewProps = {
  day: number;
  cookWeek: WeekId;
  checks: CheckMap;
  onWeek: (week: WeekId) => void;
  onCheck: (id: string, checked: boolean) => void;
};

export function CookView({ day, cookWeek, checks, onWeek, onCheck }: CookViewProps) {
  const block = cookBlock(cookWeek);
  const sat = block.tasks.filter((task) => task.when === "saturday");
  const sun = block.tasks.filter((task) => task.when === "sunday");
  const ids = block.tasks.map((task) => task.id);
  const progress = checkedCount(checks, ids);
  const focus = cookFocus(day);

  return (
    <section className="stack">
      <article className="callout">
        <h2>Sunday afternoon is the main cook</h2>
        <p>
          Saturday is shop, soak, chop, and freezer bags. Sunday is soup, roast veg, dressing, quinoa,
          and — from Cook B onward — beef plus tuna portions. Store in glass. Do not heat food in plastic.
        </p>
      </article>
      <div className="chip-row">
        {(Object.keys(COOK) as WeekId[]).map((id) => (
          <button
            key={id}
            type="button"
            className={id === cookWeek ? "chip active" : "chip"}
            onClick={() => onWeek(id)}
          >
            Cook {id}
          </button>
        ))}
      </div>
      <p className="muted">
        Day {day} lines up with {focus === "A" && day === 1 ? "Cook A (should already be done)" : `Cook ${focus}`}.{" "}
        {block.when}
      </p>
      <div className="section-head">
        <h2>{block.title}</h2>
        <p className="muted">
          {progress.done} of {progress.total}
        </p>
      </div>
      <h3>Saturday</h3>
      <div className="stack tight">
        {sat.map((task) => (
          <CheckRow
            key={task.id}
            id={task.id}
            label={task.title}
            detail={task.detail}
            checked={checks[task.id] === true}
            onChange={onCheck}
          />
        ))}
      </div>
      <h3>Sunday afternoon</h3>
      <div className="stack tight">
        {sun.map((task) => (
          <CheckRow
            key={task.id}
            id={task.id}
            label={task.title}
            detail={task.detail}
            checked={checks[task.id] === true}
            onChange={onCheck}
          />
        ))}
      </div>
    </section>
  );
}
