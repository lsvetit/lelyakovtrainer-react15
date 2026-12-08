import { useMemo } from "react";
import { topicsOf } from "../lib/tasks";
import { formatPercent } from "../lib/format";
import { useProgressContext } from "../context/ProgressContext";
import ProgressBar from "./ProgressBar";

export default function StatsPanel({ tasks = [] }) {
  const { progress, reset } = useProgressContext();
  const attempts = progress.attempts;

  const summary = useMemo(() => {
    const total = tasks.length;
    const solvedIds = new Set(
      attempts.filter((a) => a.ok).map((a) => Number(a.taskId))
    );
    const solvedCount = tasks.filter((t) => solvedIds.has(t.id)).length;
    const okCount = attempts.filter((a) => a.ok).length;
    const accuracyText = formatPercent(okCount, attempts.length);

    const topics = topicsOf(tasks).map((topic) => {
      const topicTasks = tasks.filter((t) => t.topic === topic);
      const topicIds = new Set(topicTasks.map((t) => t.id));
      const topicSolved = topicTasks.filter((t) => solvedIds.has(t.id)).length;
      const topicAttempts = attempts.filter((a) =>
        topicIds.has(Number(a.taskId))
      ).length;

      return {
        topic,
        solved: topicSolved,
        total: topicTasks.length,
        attempts: topicAttempts,
      };
    });

    return {
      total,
      solvedCount,
      attemptsCount: attempts.length,
      accuracyText,
      topics,
    };
  }, [attempts, tasks]);

  function handleResetClick() {
    if (window.confirm("Сбросить весь сохранённый прогресс и попытки?")) {
      reset();
    }
  }

  function handleExportCsv() {
    const header = ["ID", "Тема", "Название", "Попыток", "Решено"];
    const rows = [header.join(";")];

    for (const task of tasks) {
      const taskAttempts = attempts.filter(
        (a) => Number(a.taskId) === Number(task.id)
      );
      const solved = taskAttempts.some((a) => a.ok) ? "Да" : "Нет";
      rows.push(
        [task.id, task.topic, `"${task.title}"`, taskAttempts.length, solved].join(";")
      );
    }

    const blob = new Blob(["\uFEFF" + rows.join("\r\n")], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `trainer-react-results-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.append(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  return (
    <>
      <div className="stats-summary">
        <div className="stat-item">
          <span className="stat-label">Решено задач</span>
          <strong>
            {summary.solvedCount} из {summary.total}
          </strong>
        </div>
        <div className="stat-item">
          <span className="stat-label">Всего попыток</span>
          <strong>{summary.attemptsCount}</strong>
        </div>
        <div className="stat-item">
          <span className="stat-label">Доля верных ответов</span>
          <strong>{summary.accuracyText}</strong>
        </div>
      </div>

      <ProgressBar
        value={summary.solvedCount}
        max={summary.total}
        label="Общий прогресс"
      />

      <div className="table-scroll">
        <table>
          <caption>Прогресс по темам</caption>
          <thead>
            <tr>
              <th scope="col">Тема</th>
              <th scope="col">Решено</th>
              <th scope="col">Всего</th>
              <th scope="col">Попыток</th>
            </tr>
          </thead>
          <tbody>
            {summary.topics.map((row) => (
              <tr key={row.topic}>
                <th scope="row">{row.topic}</th>
                <td>{row.solved}</td>
                <td>{row.total}</td>
                <td>{row.attempts}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <th scope="row">Итого</th>
              <td>{summary.solvedCount}</td>
              <td>{summary.total}</td>
              <td>{summary.attemptsCount}</td>
            </tr>
          </tfoot>
        </table>
      </div>

      <div className="stats-actions">
        <button type="button" onClick={handleExportCsv}>
          Экспорт в CSV
        </button>
        <button type="button" className="btn-danger" onClick={handleResetClick}>
          Сбросить результаты
        </button>
      </div>
    </>
  );
}