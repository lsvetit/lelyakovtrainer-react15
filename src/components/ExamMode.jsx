import { useEffect, useState } from "react";
import { checkNumeric } from "../lib/check";
import { formatTimer } from "../lib/format";

function pickRandomTasks(tasks, count = 5) {
  const copy = [...tasks];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, Math.min(count, copy.length));
}

export default function ExamMode({ tasks, onExit }) {
  const [examTasks, setExamTasks] = useState(() => pickRandomTasks(tasks, 5));
  const [answers, setAnswers] = useState({});
  const [elapsedSec, setElapsedSec] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setExamTasks(pickRandomTasks(tasks, 5));
  }, [tasks]);

  useEffect(() => {
    if (submitted) return undefined;
    const id = setInterval(() => setElapsedSec((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [submitted]);

  function handleAnswerChange(taskId, val) {
    setAnswers((prev) => ({ ...prev, [taskId]: val }));
  }

  function handleFinish(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  function handleRestart() {
    setExamTasks(pickRandomTasks(tasks, 5));
    setAnswers({});
    setElapsedSec(0);
    setSubmitted(false);
  }

  const score = examTasks.reduce((acc, task) => {
    const raw = answers[task.id] ?? "";
    const res = checkNumeric(raw, task.answer.value, task.answer.tolerance);
    return acc + (res.ok ? 1 : 0);
  }, 0);

  return (
    <div className="exam-box">
      <div className="exam-toolbar">
        <div>
          <strong>Режим «Контрольная»</strong> — задач: {examTasks.length} · Время:{" "}
          <span>{formatTimer(elapsedSec)}</span>
        </div>
        <button type="button" className="btn-secondary" onClick={onExit}>
          Выйти из контрольной
        </button>
      </div>

      <p className="exam-note">
        Подсказки и разборы в режиме контрольной скрыты. Заполните ответы и нажмите «Завершить контрольную».
      </p>

      <form onSubmit={handleFinish}>
        <div className="cards">
          {examTasks.map((task, idx) => (
            <article key={task.id} className="card">
              <div className="card-header">
                <h3>
                  {idx + 1}. {task.title}
                </h3>
              </div>
              <span className="badge">Ур. {task.level}</span>
              <p className="statement">{task.statement}</p>
              <label className="exam-input-label">
                Ответ, {task.answer.unit}
                <input
                  type="text"
                  inputMode="decimal"
                  value={answers[task.id] ?? ""}
                  onChange={(e) => handleAnswerChange(task.id, e.target.value)}
                  disabled={submitted}
                />
              </label>
            </article>
          ))}
        </div>

        <div className="stats-actions">
          {!submitted ? (
            <button type="submit">Завершить контрольную</button>
          ) : (
            <button type="button" onClick={handleRestart}>
              Пройти новую выборку
            </button>
          )}
        </div>
      </form>

      {submitted && (
        <div className="exam-summary" role="status">
          <h3>Итог контрольной работы</h3>
          <p>
            Верно решено: <strong>{score} из {examTasks.length}</strong> за время{" "}
            <strong>{formatTimer(elapsedSec)}</strong>.
          </p>
        </div>
      )}
    </div>
  );
}