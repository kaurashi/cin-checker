import { Files, CheckCircle2, XCircle } from "lucide-react";

function SummaryCards({ results }) {
  const total = results.length;
  const valid = results.filter((item) => item.valid).length;
  const invalid = total - valid;

  const cards = [
    {
      title: "Total identifiers",
      value: total,
      icon: Files,
      className: "summary-blue"
    },
    {
      title: "Valid identifiers",
      value: valid,
      icon: CheckCircle2,
      className: "summary-green"
    },
    {
      title: "Invalid identifiers",
      value: invalid,
      icon: XCircle,
      className: "summary-red"
    }
  ];

  return (
    <section className="summary-grid">
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <div className="summary-card" key={card.title}>
            <div className={`summary-icon ${card.className}`}>
              <Icon size={20} />
            </div>

            <div>
              <p>{card.title}</p>
              <h3>{card.value}</h3>
            </div>
          </div>
        );
      })}
    </section>
  );
}

export default SummaryCards;
