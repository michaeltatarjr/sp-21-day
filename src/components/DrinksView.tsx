import { DRINK_ALLOW, DRINK_BAN, SHAKE_RECIPE } from "../data/catalog";

export function DrinksView() {
  return (
    <section className="stack">
      <article className="callout warn">
        <h2>Taper caffeine and alcohol before Day 1</h2>
        <p>Going cold turkey is how people get headaches in the first 48 hours. One serving a day, then none.</p>
      </article>
      <h2>What you can drink</h2>
      <ul className="pair-list">
        {DRINK_ALLOW.map(([name, how]) => (
          <li key={name}>
            <strong>{name}</strong>
            <span>{how}</span>
          </li>
        ))}
      </ul>
      <h2>What you cannot drink</h2>
      <ul className="pair-list">
        {DRINK_BAN.map(([name, why]) => (
          <li key={name}>
            <strong>{name}</strong>
            <span>{why}</span>
          </li>
        ))}
      </ul>
      <h3>Basic Dairy Free shake</h3>
      <p>{SHAKE_RECIPE}</p>
      <p className="muted">
        Chocolate/Vanilla formulas use 4 scoops. You are on Dairy Free, so stay at 2 scoops. Do not add
        Whey Pro Complete — that is dairy. Extra protein = another DF shake, chia, hemp, or pumpkin seeds.
      </p>
    </section>
  );
}
