"use client";

import { useState } from "react";
import type { RatioCompareBlock as RatioCompareBlockType } from "@/lib/lessons/types";

type Props = {
  block: RatioCompareBlockType;
  solved: boolean;
  onAttempt: (correct: boolean, payload?: Record<string, unknown>) => void;
  onHint: () => void;
};

function RatioCard({ opposite, adjacent, label }: { opposite: number; adjacent: number; label: string }) {
  const value = opposite / adjacent;
  return (
    <div className="ratio-card">
      <span className="ratio-card-label">{label}</span>
      <div className="mini-triangle" aria-hidden="true">
        <svg viewBox="0 0 210 150">
          <path d="M35 122 L175 122 L175 30 Z" />
          <text x="183" y="80">{opposite}</text>
          <text x="95" y="143">{adjacent}</text>
        </svg>
      </div>
      <div className="fraction-line">
        <span>{opposite}</span><span className="fraction-bar" /><span>{adjacent}</span>
        <span className="equals">= {value.toFixed(2).replace(".", ",")}</span>
      </div>
    </div>
  );
}

export default function RatioCompareBlock({ block, solved, onAttempt, onHint }: Props) {
  const [selected, setSelected] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<"correct" | "wrong" | null>(solved ? "correct" : null);
  const [showHint, setShowHint] = useState(false);

  function choose(id: string) {
    if (solved) return;
    const correct = id === block.correctId;
    setSelected(id);
    setFeedback(correct ? "correct" : "wrong");
    onAttempt(correct, { selectedOption: id, correctOption: block.correctId });
  }

  return (
    <div className="block-content exercise-block">
      {block.eyebrow && <span className="eyebrow">{block.eyebrow}</span>}
      <h2>{block.title}</h2>
      <p className="prompt">{block.prompt}</p>

      <div className="ratio-grid">
        <RatioCard {...block.first} label="Triángulo A" />
        <RatioCard {...block.second} label="Triángulo B" />
      </div>

      <div className="options-list compact-options">
        {block.options.map((option) => (
          <button key={option.id} type="button" disabled={solved} onClick={() => choose(option.id)} className={`option-button ${selected === option.id ? "selected-option" : ""}`}>
            <span className="option-letter">{option.id.toUpperCase()}</span>
            <span>{option.label}</span>
          </button>
        ))}
      </div>

      {feedback === "correct" && <div className="feedback correct-feedback">✓ {block.success}</div>}
      {feedback === "wrong" && <div className="feedback wrong-feedback">Todavía no. {block.error}</div>}

      {!solved && <button className="hint-button" type="button" onClick={() => { if (!showHint) onHint(); setShowHint(true); }}>{showHint ? "Pista abierta" : "Necesito una pista"}</button>}
      {showHint && !solved && <div className="hint-box">💡 {block.hint}</div>}
    </div>
  );
}
