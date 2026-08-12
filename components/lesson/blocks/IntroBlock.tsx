import type { IntroBlock as IntroBlockType } from "@/lib/lessons/types";

export default function IntroBlock({ block }: { block: IntroBlockType }) {
  return (
    <div className="block-content prose-block">
      {block.eyebrow && <span className="eyebrow">{block.eyebrow}</span>}
      <h2>{block.title}</h2>
      {block.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      {block.keyIdea && (
        <div className="key-idea">
          <span>Idea que investigaremos</span>
          <strong>{block.keyIdea}</strong>
        </div>
      )}
    </div>
  );
}
