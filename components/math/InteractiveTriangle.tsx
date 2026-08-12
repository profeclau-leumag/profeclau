"use client";

import type { ReferenceAngle, TriangleTarget } from "@/lib/lessons/types";

type SideId = "AB" | "BC" | "AC";
type Point = { x: number; y: number };

type Props = {
  referenceAngle: ReferenceAngle;
  target: TriangleTarget;
  rotation?: number;
  mirror?: boolean;
  selectedSide?: SideId | null;
  onSelect: (side: SideId) => void;
  disabled?: boolean;
};

const basePoints: Record<"A" | "B" | "C", Point> = {
  A: { x: 78, y: 252 },
  B: { x: 326, y: 252 },
  C: { x: 326, y: 68 },
};

const center: Point = { x: 202, y: 160 };

function transformPoint(point: Point, rotation: number, mirror: boolean): Point {
  const mirroredX = mirror ? center.x - (point.x - center.x) : point.x;
  const dx = mirroredX - center.x;
  const dy = point.y - center.y;
  const radians = (rotation * Math.PI) / 180;

  return {
    x: center.x + dx * Math.cos(radians) - dy * Math.sin(radians),
    y: center.y + dx * Math.sin(radians) + dy * Math.cos(radians),
  };
}

function midpoint(a: Point, b: Point): Point {
  return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
}

export function getCorrectSide(referenceAngle: ReferenceAngle, target: TriangleTarget): SideId {
  if (target === "hypotenuse") return "AC";
  if (referenceAngle === "A") return target === "opposite" ? "BC" : "AB";
  return target === "opposite" ? "AB" : "BC";
}

export default function InteractiveTriangle({
  referenceAngle,
  target,
  rotation = 0,
  mirror = false,
  selectedSide,
  onSelect,
  disabled = false,
}: Props) {
  const A = transformPoint(basePoints.A, rotation, mirror);
  const B = transformPoint(basePoints.B, rotation, mirror);
  const C = transformPoint(basePoints.C, rotation, mirror);
  const points = { A, B, C };
  const correctSide = getCorrectSide(referenceAngle, target);

  const sides: Array<{ id: SideId; from: keyof typeof points; to: keyof typeof points }> = [
    { id: "AB", from: "A", to: "B" },
    { id: "BC", from: "B", to: "C" },
    { id: "AC", from: "A", to: "C" },
  ];

  const refPoint = referenceAngle === "A" ? A : C;
  const refLabel = referenceAngle === "A" ? "α" : "β";

  return (
    <div className="triangle-stage">
      <svg viewBox="0 0 410 330" className="triangle-svg" aria-label="Triángulo rectángulo interactivo">
        <defs>
          <filter id="softGlow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>

        <polygon
          points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`}
          className="triangle-fill"
        />

        {sides.map((side) => {
          const p1 = points[side.from];
          const p2 = points[side.to];
          const isSelected = selectedSide === side.id;
          const selectedCorrect = isSelected && side.id === correctSide;
          const selectedWrong = isSelected && side.id !== correctSide;
          return (
            <g key={side.id}>
              <line
                x1={p1.x}
                y1={p1.y}
                x2={p2.x}
                y2={p2.y}
                className="triangle-hitline"
                role="button"
                tabIndex={disabled ? -1 : 0}
                aria-label={`Seleccionar lado ${side.id}`}
                onClick={() => !disabled && onSelect(side.id)}
                onKeyDown={(event) => {
                  if (!disabled && (event.key === "Enter" || event.key === " ")) onSelect(side.id);
                }}
              />
              <line
                x1={p1.x}
                y1={p1.y}
                x2={p2.x}
                y2={p2.y}
                className={`triangle-side ${selectedCorrect ? "side-correct" : ""} ${selectedWrong ? "side-wrong" : ""}`}
                filter={isSelected ? "url(#softGlow)" : undefined}
              />
            </g>
          );
        })}

        <circle cx={refPoint.x} cy={refPoint.y} r="29" className="reference-angle-ring" />
        <text x={refPoint.x + (referenceAngle === "A" ? 20 : -29)} y={refPoint.y + (referenceAngle === "A" ? -14 : 28)} className="reference-angle-label">
          {refLabel}
        </text>

        <circle cx={B.x} cy={B.y} r="18" className="right-angle-dot" />
        <text x={B.x - 8} y={B.y + 6} className="right-angle-label">90°</text>

        {Object.entries(points).map(([name, point]) => (
          <g key={name}>
            <circle cx={point.x} cy={point.y} r="6" className="vertex-dot" />
          </g>
        ))}
      </svg>
      <p className="tap-note">Toca directamente uno de los lados del triángulo.</p>
    </div>
  );
}
