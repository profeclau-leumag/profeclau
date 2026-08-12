"use client";

import { useState } from "react";
import type { MultipleChoiceBlock as MultipleChoiceBlockType } from "@/lib/lessons/types";

type Props = {
  block: MultipleChoiceBlockType;
  solved: boolean;
  onAttempt: (correct: boolean, payload?: Record<string, unknown>) => void;
  onHint: () => void;
};

export default function MultipleChoiceBlock({ block, solved, onAttempt, onHint }: Props) {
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
    <div className="block-content exercise-block narrow-block">
      {block.eyebrow && <span className="eyebrow">{block.eyebrow}</span>}
      <h2>{block.title}</h2>
      <p className="prompt">{block.prompt}</p>

      <div className="options-list">
        {block.options.map((option) => (
          <button
            key={option.id}
            type="button"
            onClick={() => choose(option.id)}
            disabled={solved}
            className={`option-button ${selected === option.id ? "selected-option" : ""}`}
          >
            <span className="option-letter">{option.id.toUpperCase()}</span>
            <span>{option.label}</span>
          </button>
        ))}
      </div>

      {feedback === "correct" && <div className="feedback correct-feedback">✓ {block.success}</div>}
      {feedback === "wrong" && <div className="feedback wrong-feedback">Todavía no. {block.error}</div>}

      {block.hint && !solved && (
        <button className="hint-button" type="button" onClick={() => { if (!showHint) onHint(); setShowHint(true); }}>
          {showHint ? "Pista abierta" : "Necesito una pista"}
        </button>
      )}
      {showHint && block.hint && !solved && <div className="hint-box">💡 {block.hint}</div>}
    </div>
  );
}
