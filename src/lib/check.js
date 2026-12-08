export function parseNumber(raw) {
  if (raw === null || raw === undefined) return NaN;
  const cleaned = String(raw).trim().replace(",", ".");
  if (cleaned === "") return NaN;
  const value = Number(cleaned);
  return Number.isFinite(value) ? value : NaN;
}

export function checkNumeric(raw, expected, tolerance = 0.01) {
  const actual = parseNumber(raw);
  if (Number.isNaN(actual)) {
    return { ok: false, reason: "not-a-number", actual: null };
  }
  const ok = Math.abs(actual - expected) <= tolerance;
  return {
    ok,
    reason: ok ? "ok" : "mismatch",
    actual,
    expected,
  };
}

export function checkText(raw, expected) {
  const actual = String(raw ?? "").trim().toLowerCase();
  const target = String(expected ?? "").trim().toLowerCase();
  const ok = actual.length > 0 && actual === target;
  return { ok, reason: ok ? "ok" : "mismatch", actual, expected: target };
}

export function toAmperes(value, unit = "A") {
  if (unit === "mA") return value / 1000;
  return value;
}