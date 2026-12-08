// src/components/ProgressBar.jsx
import { formatPercent } from "../lib/format";

export default function ProgressBar({ value = 0, max = 1, label = "Прогресс" }) {
  const safeMax = max > 0 ? max : 1;
  const safeValue = Math.min(Math.max(0, value), safeMax);

  return (
    <div className="progress-bar-wrap">
      <label htmlFor="overall-progress">
        {label}: {safeValue} / {max} ({formatPercent(safeValue, max)})
      </label>
      <progress id="overall-progress" value={safeValue} max={safeMax}>
        {safeValue} из {max}
      </progress>
    </div>
  );
}