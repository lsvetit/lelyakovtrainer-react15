export function formatPercent(part, total) {
  if (!total || total <= 0) return "0%";
  const pct = Math.round((part / total) * 100);
  return `${pct}%`;
}

export function formatTimer(totalSeconds) {
  const safe = Math.max(0, Math.floor(Number(totalSeconds) || 0));
  const mm = String(Math.floor(safe / 60)).padStart(2, "0");
  const ss = String(safe % 60).padStart(2, "0");
  return `${mm}:${ss}`;
}

export function formatAttemptsLabel(attempts, maxAttempts = 3) {
  return `Попыток: ${attempts} из ${maxAttempts}`;
}