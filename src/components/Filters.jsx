import { useMemo } from "react";
import { topicsOf } from "../lib/tasks";

export default function Filters({
  value = { search: "", subject: "", topic: "", level: 0 },
  onChange,
  onReset,
  tasks = [],
  onRandom,
}) {
  const topics = useMemo(() => topicsOf(tasks), [tasks]);

  function updateField(field, fieldValue) {
    onChange?.((prev) => ({
      ...prev,
      [field]: fieldValue,
    }));
  }

  return (
    <div className="filter-panel">
      <label>
        Поиск по условию:
        <input
          type="search"
          value={value.search || ""}
          onChange={(e) => updateField("search", e.target.value)}
          placeholder="Например: резистор, 12 В..."
        />
      </label>

      <label>
        Предмет:
        <select
          value={value.subject || ""}
          onChange={(e) => updateField("subject", e.target.value)}
        >
          <option value="">Все предметы</option>
          <option value="physics">Физика</option>
        </select>
      </label>

      <label>
        Тема:
        <select
          value={value.topic || ""}
          onChange={(e) => updateField("topic", e.target.value)}
        >
          <option value="">Все темы</option>
          {topics.map((topic) => (
            <option key={topic} value={topic}>
              {topic}
            </option>
          ))}
        </select>
      </label>

      <label>
        Уровень:
        <select
          value={value.level || 0}
          onChange={(e) => updateField("level", Number(e.target.value))}
        >
          <option value={0}>Все уровни</option>
          <option value={1}>1 — базовый</option>
          <option value={2}>2 — средний</option>
          <option value={3}>3 — повышенный</option>
        </select>
      </label>

      <div className="filter-actions">
        {onRandom && (
          <button type="button" onClick={onRandom}>
            Случайная задача
          </button>
        )}
        <button type="button" className="btn-secondary" onClick={onReset}>
          Сбросить
        </button>
      </div>
    </div>
  );
}