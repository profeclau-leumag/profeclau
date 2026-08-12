import type { SummaryBlock as SummaryBlockType } from "@/lib/lessons/types";

export default function SummaryBlock({ block, accuracy }: { block: SummaryBlockType; accuracy: number }) {
  return (
    <div className="block-content summary-block">
      {block.eyebrow && <span className="eyebrow">{block.eyebrow}</span>}
      <div className="completion-badge">✓</div>
      <h2>{block.title}</h2>
      <div className="summary-score">
        <strong>{accuracy}%</strong>
        <span>precisión al primer intento</span>
      </div>
      <ul className="summary-list">
        {block.items.map((item) => <li key={item}>{item}</li>)}
      </ul>
      {block.question && <div className="key-idea"><span>Idea clave</span><strong>{block.question}</strong></div>}
      {block.next && <p className="next-lesson">→ {block.next}</p>}
    </div>
  );
}
