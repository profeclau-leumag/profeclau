"use client";

import type { LessonBlock } from "@/lib/lessons/types";
import IntroBlock from "@/components/lesson/blocks/IntroBlock";
import TriangleSelectBlock from "@/components/lesson/blocks/TriangleSelectBlock";
import MultipleChoiceBlock from "@/components/lesson/blocks/MultipleChoiceBlock";
import RatioCompareBlock from "@/components/lesson/blocks/RatioCompareBlock";
import SummaryBlock from "@/components/lesson/blocks/SummaryBlock";

type Props = {
  block: LessonBlock;
  solved: boolean;
  accuracy: number;
  onAttempt: (correct: boolean, payload?: Record<string, unknown>) => void;
  onHint: () => void;
};

export function blockRequiresAnswer(block: LessonBlock): boolean {
  return block.type === "triangle-select" || block.type === "multiple-choice" || block.type === "ratio-compare";
}

export default function BlockRenderer({ block, solved, accuracy, onAttempt, onHint }: Props) {
  switch (block.type) {
    case "intro":
      return <IntroBlock block={block} />;
    case "triangle-select":
      return <TriangleSelectBlock block={block} solved={solved} onAttempt={onAttempt} onHint={onHint} />;
    case "multiple-choice":
      return <MultipleChoiceBlock block={block} solved={solved} onAttempt={onAttempt} onHint={onHint} />;
    case "ratio-compare":
      return <RatioCompareBlock block={block} solved={solved} onAttempt={onAttempt} onHint={onHint} />;
    case "summary":
      return <SummaryBlock block={block} accuracy={accuracy} />;
  }
}
