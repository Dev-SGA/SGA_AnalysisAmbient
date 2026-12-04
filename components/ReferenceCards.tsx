export type ReferenceCard = {
  title: string;
  kicker: string;
  description: string;
  items: string[];
};

export function ReferenceCards({ cards }: { cards: ReferenceCard[] }) {
  return (
    <section className="reference-grid">
      {cards.map((card) => (
        <article className="reference-card" key={card.title}>
          <p>{card.kicker}</p>
          <h2>{card.title}</h2>
          <span>{card.description}</span>
          <ul>
            {card.items.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </article>
      ))}
    </section>
  );
}
