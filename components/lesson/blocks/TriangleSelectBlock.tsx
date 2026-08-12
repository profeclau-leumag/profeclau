"use client";

import { useState } from "react";
import InteractiveTriangle, { getCorrectSide } from "@/components/math/InteractiveTriangle";
import type { TriangleSelectBlock as TriangleSelectBlockType } from "@/lib/lessons/types";

type Props = {
  block: TriangleSelectBlockType;
  solved: boolean;
  onAttempt: (correct: boolean, payload?: Record<string, unknown>) => void;
  onHint: () => void;
};

export default function TriangleSelectBlock({ block, solved, onAttempt, onHint }: Props) {
  const [selectedSide, setSelectedSide] = useState<"AB" | "BC" | "AC" | null>(null);
  const [feedback, setFeedback] = useState<"correct" | "wrong" | null>(solved ? "correct" : null);
  const [showHint, setShowHint] = useState(false);

  function handleSelect(side: "AB" | "BC" | "AC") {
    if (solved) return;
    const correctSide = getCorrectSide(block.referenceAngle, block.target);
    const correct = side === correctSide;
    setSelectedSide(side);
    setFeedback(correct ? "correct" : "wrong");
    onAttempt(correct, { selectedSide: side, correctSide, target: block.target, referenceAngle: block.referenceAngle });
  }

  function revealHint() {
    if (!showHint) onHint();
    setShowHint(true);
  }

  return (
    <div className="block-content exercise-block">
      {block.eyebrow && <span className="eyebrow">{block.eyebrow}</span>}
      <h2>{block.title}</h2>
      <p className="prompt">{block.prompt}</p>

      <InteractiveTriangle
        referenceAngle={block.referenceAngle}
        target={block.target}
        rotation={block.rotation}
        mirror={block.mirror}
        selectedSide={selectedSide}
        onSelect={handleSelect}
        disabled={solved}
      />

      {feedback === "correct" && <div className="feedback correct-feedback">✓ {block.success}</div>}
      {feedback === "wrong" && <div className="feedback wrong-feedback">Todavía no. {block.error}</div>}

      {!solved && (
        <button className="hint-button" onClick={revealHint} type="button">
          {showHint ? "Pista abierta" : "Necesito una pista"}
        </button>
      )}
      {showHint && !solved && <div className="hint-box">💡 {block.hint}</div>}
    </div>
  );
}
