export type LocalEvent = {
  type: "lesson_started" | "answer_attempt" | "hint_opened" | "block_completed" | "lesson_completed" | "lesson_reset";
  lessonSlug: string;
  blockId?: string;
  timestamp: string;
  sessionId: string;
  payload?: Record<string, unknown>;
};

const SESSION_KEY = "proyecto-trig:session-id";
const EVENTS_KEY = "proyecto-trig:events";

export function getSessionId(): string {
  if (typeof window === "undefined") return "server";

  let sessionId = window.localStorage.getItem(SESSION_KEY);
  if (!sessionId) {
    sessionId = typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : `session-${Date.now()}-${Math.random().toString(16).slice(2)}`;
    window.localStorage.setItem(SESSION_KEY, sessionId);
  }
  return sessionId;
}

export function trackLocalEvent(event: Omit<LocalEvent, "timestamp" | "sessionId">): void {
  if (typeof window === "undefined") return;

  const stored = window.localStorage.getItem(EVENTS_KEY);
  const events: LocalEvent[] = stored ? JSON.parse(stored) : [];
  const next: LocalEvent = {
    ...event,
    timestamp: new Date().toISOString(),
    sessionId: getSessionId(),
  };

  // Evita crecimiento ilimitado en dispositivos compartidos.
  const updated = [...events, next].slice(-500);
  window.localStorage.setItem(EVENTS_KEY, JSON.stringify(updated));
}

export function clearLessonEvents(lessonSlug: string): void {
  if (typeof window === "undefined") return;
  const stored = window.localStorage.getItem(EVENTS_KEY);
  if (!stored) return;
  const events: LocalEvent[] = JSON.parse(stored);
  const kept = events.filter((event) => event.lessonSlug !== lessonSlug);
  window.localStorage.setItem(EVENTS_KEY, JSON.stringify(kept));
}
