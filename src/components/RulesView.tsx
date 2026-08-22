import { ESSENTIALS, FOOD_RULES } from "../data/catalog";

export function RulesView() {
  return (
    <section className="stack">
      <article className="callout warn">
        <h2>Not medical advice</h2>
        <p>
          This app follows the published Standard Process 21-day Purification Program for SP Complete
          Dairy Free + Gastro-Fiber. If your practitioner changed doses, follow them. If you take
          prescription medication, ask the prescribing clinician before you start — Gastro-Fiber is taken
          at least 2 hours away from medications.
        </p>
      </article>

      <h2>Hard food rules</h2>
      <ul className="pair-list">
        {FOOD_RULES.map(([allow, ban]) => (
          <li key={allow}>
            <strong>Do: {allow}</strong>
            <span>Do not: {ban}</span>
          </li>
        ))}
      </ul>

      <h2>Tuna and beef (Days 11–21)</h2>
      <p>
        Official fish is deep-sea, not farm-raised; 1–2 of your daily protein servings should be fish.
        This plan uses one tuna meal and one grass-fed beef meal per day. Tuna must be water- or
        olive-oil packed — no soy oil or flavored pouches. No mayonnaise. Beef is broiled, baked,
        roasted, or skillet-cooked; no breadcrumbs, egg binders, or lunch meat.
      </p>

      <h2>Daily essentials</h2>
      <ul className="pair-list">
        {ESSENTIALS.map(([topic, action]) => (
          <li key={topic}>
            <strong>{topic}</strong>
            <span>{action}</span>
          </li>
        ))}
      </ul>

      <h2>Sources</h2>
      <ul className="link-list">
        <li>
          <a href="https://www.standardprocess.com/programs/body-purification" target="_blank" rel="noopener noreferrer">
            Purification Program FAQs
          </a>
        </li>
        <li>
          <a href="https://n.b5z.net/i/u/10171816/f/purification_program.pdf" target="_blank" rel="noopener noreferrer">
            Patient program guide (PDF)
          </a>
        </li>
      </ul>
      <p className="muted">
        Standard Process statements on this program have not been evaluated by the FDA. Products are not
        intended to diagnose, treat, cure, or prevent any disease. Menus are original and
        protocol-compliant, not a copy of the copyrighted recipe booklet.
      </p>
    </section>
  );
}
