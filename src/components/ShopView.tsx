import { GROUP_LABEL, SHOPS } from "../data/catalog";
import type { CheckMap, ShopGroup, WeekId } from "../data/types";
import { checkedCount, shopFocus, shopList } from "../lib/schedule";
import { CheckRow } from "./CheckRow";

const GROUPS: ShopGroup[] = ["produce", "dry", "fridge", "drinks", "have"];

type ShopViewProps = {
  day: number;
  shopWeek: WeekId;
  checks: CheckMap;
  onWeek: (week: WeekId) => void;
  onCheck: (id: string, checked: boolean) => void;
};

export function ShopView({ day, shopWeek, checks, onWeek, onCheck }: ShopViewProps) {
  const list = shopList(shopWeek);
  const ids = list.items.map((item) => item.id);
  const progress = checkedCount(checks, ids);
  const focus = shopFocus(day);

  return (
    <section className="stack">
      <article className="callout">
        <h2>Saturday shop, Sunday cook</h2>
        <p>
          Calendar assumes Monday = Day 1. Shop A is the Saturday before you start. Shop B is Day 6.
          Shop C is Day 13. Tuna and grass-fed beef stay in the “already have” group.
        </p>
      </article>
      <p className="muted">
        {focus === shopWeek
          ? `Shop ${shopWeek} matches Day ${day}.`
          : `Suggested list for Day ${day} is Shop ${focus}. You are viewing Shop ${shopWeek}.`}
      </p>
      <div className="chip-row">
        {SHOPS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={item.id === shopWeek ? "chip active" : "chip"}
            onClick={() => onWeek(item.id)}
          >
            Shop {item.id}
          </button>
        ))}
      </div>
      <div className="section-head">
        <h2>{list.title}</h2>
        <p className="muted">
          {progress.done} of {progress.total}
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
    </section>
  );
}
