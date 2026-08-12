"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import BlockRenderer, { blockRequiresAnswer } from "@/components/lesson/BlockRenderer";
import ProgressBar from "@/components/lesson/ProgressBar";
import type { Lesson } from "@/lib/lessons/types";
import { clearLessonEvents, trackLocalEvent } from "@/lib/analytics/localAnalytics";

type BlockState = { attempts: number; solved: boolean; hints: number };
type ProgressState = Record<string, BlockState>;

function progressKey(slug: string) {
  return `proyecto-trig:progress:${slug}`;
}

function emptyBlockState(): BlockState {
  return { attempts: 0, solved: false, hints: 0 };
}

export default function LessonEngine({ lesson }: { lesson: Lesson }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [progress, setProgress] = useState<ProgressState>({});
  const [loaded, setLoaded] = useState(false);
  const currentBlock = lesson.blocks[currentIndex];
  const currentState = progress[currentBlock.id] ?? emptyBlockState();

  useEffect(() => {
    const raw = window.localStorage.getItem(progressKey(lesson.slug));
    if (raw) {
      try {
        const saved = JSON.parse(raw) as { currentIndex?: number; progress?: ProgressState };
        if (saved.progress) setProgress(saved.progress);
        if (typeof saved.currentIndex === "number") {
          setCurrentIndex(Math.min(saved.currentIndex, lesson.blocks.length - 1));
        }
      } catch {
        window.localStorage.removeItem(progressKey(lesson.slug));
      }
    } else {
      trackLocalEvent({ type: "lesson_started", lessonSlug: lesson.slug });
    }
    setLoaded(true);
  }, [lesson.blocks.length, lesson.slug]);

  useEffect(() => {
    if (!loaded) return;
    window.localStorage.setItem(progressKey(lesson.slug), JSON.stringify({ currentIndex, progress }));
  }, [currentIndex, loaded, lesson.slug, progress]);

  const exerciseBlocks = useMemo(() => lesson.blocks.filter(blockRequiresAnswer), [lesson.blocks]);
  const firstTryCorrect = exerciseBlocks.filter((block) => progress[block.id]?.solved && progress[block.id]?.attempts === 1).length;
  const accuracy = exerciseBlocks.length ? Math.round((firstTryCorrect / exerciseBlocks.length) * 100) : 100;
  const canContinue = !blockRequiresAnswer(currentBlock) || currentState.solved;
  const isLast = currentIndex === lesson.blocks.length - 1;

  function handleAttempt(correct: boolean, payload?: Record<string, unknown>) {
    setProgress((previous) => {
      const state = previous[currentBlock.id] ?? emptyBlockState();
      const nextState = { ...state, attempts: state.attempts + 1, solved: state.solved || correct };
      return { ...previous, [currentBlock.id]: nextState };
    });

    trackLocalEvent({
      type: "answer_attempt",
      lessonSlug: lesson.slug,
      blockId: currentBlock.id,
      payload: { correct, ...payload },
    });

    if (correct) {
      trackLocalEvent({ type: "block_completed", lessonSlug: lesson.slug, blockId: currentBlock.id });
    }
  }

  function handleHint() {
    setProgress((previous) => {
      const state = previous[currentBlock.id] ?? emptyBlockState();
      return { ...previous, [currentBlock.id]: { ...state, hints: state.hints + 1 } };
    });
    trackLocalEvent({ type: "hint_opened", lessonSlug: lesson.slug, blockId: currentBlock.id });
  }

  function next() {
    if (!canContinue || isLast) return;
    const nextIndex = currentIndex + 1;
    setCurrentIndex(nextIndex);
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (nextIndex === lesson.blocks.length - 1) {
      trackLocalEvent({ type: "lesson_completed", lessonSlug: lesson.slug, payload: { accuracy } });
    }
  }

  function previous() {
    if (currentIndex === 0) return;
    setCurrentIndex((index) => index - 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function resetLesson() {
    window.localStorage.removeItem(progressKey(lesson.slug));
    clearLessonEvents(lesson.slug);
    setProgress({});
    setCurrentIndex(0);
    trackLocalEvent({ type: "lesson_reset", lessonSlug: lesson.slug });
  }

  return (
    <main className="lesson-shell">
      <header className="lesson-header">
        <Link href="/" className="brand compact-brand"><span className="brand-mark">△</span><span>Proyecto Trig</span></Link>
        <div className="lesson-header-meta">
          <span>{lesson.course}</span>
          <span>·</span>
          <span>{lesson.estimatedMinutes} min aprox.</span>
        </div>
      </header>

      <div className="lesson-layout">
        <aside className="lesson-sidebar">
          <span className="eyebrow">{lesson.unit}</span>
          <h1>{lesson.title}</h1>
          <p>{lesson.subtitle}</p>
          <ProgressBar current={currentIndex + 1} total={lesson.blocks.length} />
          <button type="button" className="reset-link" onClick={resetLesson}>Reiniciar lección</button>
        </aside>

        <section className="lesson-card-main">
          <BlockRenderer
            key={currentBlock.id}
            block={currentBlock}
            solved={currentState.solved}
            accuracy={accuracy}
            onAttempt={handleAttempt}
            onHint={handleHint}
          />

          <div className="lesson-navigation">
            <button type="button" className="secondary-button" onClick={previous} disabled={currentIndex === 0}>← Atrás</button>
            {!isLast ? (
              <button type="button" className="primary-button nav-primary" onClick={next} disabled={!canContinue}>
                Continuar →
              </button>
            ) : (
              <Link className="primary-button nav-primary" href="/">Volver al inicio</Link>
            )}
          </div>
          {!canContinue && <p className="continue-note">Responde correctamente para continuar. Puedes usar una pista si la necesitas.</p>}
        </section>
      </div>
    </main>
  );
}
