import { useEffect, useState } from "react";

const KEY = "trainer: progress";

export function useProgress() {
  const [progress, setProgress] = useState(() => {
    try {
      const parsed = JSON.parse(localStorage.getItem(KEY));
      if (parsed && Array.isArray(parsed.attempts)) {
        return parsed;
      }
      return { attempts: [] };
    } catch {
      return { attempts: [] };
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(progress));
    } catch {
      // игнорируем ошибку квоты
    }
  }, [progress]);

  function addAttempt(taskId, ok) {
    setProgress((p) => ({
      ...p,
      attempts: [
        ...p.attempts,
        { taskId: Number(taskId), ok: Boolean(ok), at: new Date().toISOString() },
      ],
    }));
  }

  function reset() {
    setProgress({ attempts: [] });
  }

  return { progress, addAttempt, reset };
}