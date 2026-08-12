export type TriangleTarget = "hypotenuse" | "opposite" | "adjacent";
export type ReferenceAngle = "A" | "C";

export type IntroBlock = {
  id: string;
  type: "intro";
  eyebrow?: string;
  title: string;
  paragraphs: string[];
  keyIdea?: string;
};

export type TriangleSelectBlock = {
  id: string;
  type: "triangle-select";
  eyebrow?: string;
  title: string;
  prompt: string;
  target: TriangleTarget;
  referenceAngle: ReferenceAngle;
  rotation?: number;
  mirror?: boolean;
  hint: string;
  success: string;
  error: string;
};

export type MultipleChoiceBlock = {
  id: string;
  type: "multiple-choice";
  eyebrow?: string;
  title: string;
  prompt: string;
  options: Array<{ id: string; label: string }>;
  correctId: string;
  hint?: string;
  success: string;
  error: string;
};

export type RatioCompareBlock = {
  id: string;
  type: "ratio-compare";
  eyebrow?: string;
  title: string;
  prompt: string;
  first: { opposite: number; adjacent: number };
  second: { opposite: number; adjacent: number };
  options: Array<{ id: string; label: string }>;
  correctId: string;
  hint: string;
  success: string;
  error: string;
};

export type SummaryBlock = {
  id: string;
  type: "summary";
  eyebrow?: string;
  title: string;
  items: string[];
  question?: string;
  next?: string;
};

export type LessonBlock =
  | IntroBlock
  | TriangleSelectBlock
  | MultipleChoiceBlock
  | RatioCompareBlock
  | SummaryBlock;

export type Lesson = {
  slug: string;
  course: string;
  unit: string;
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  blocks: LessonBlock[];
};
