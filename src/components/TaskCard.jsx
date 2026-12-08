import { useState } from "react";
import { checkNumeric } from "../lib/check";
import { formatAttemptsLabel } from "../lib/format";
import { useProgressContext } from "../context/ProgressContext";
import TaskHeader from "./TaskHeader";
import HintBlock from "./HintBlock";

const MAX_ATTEMPTS = 3;

export default function TaskCard({ task, savedAttempts = [] }) {
  const { addAttempt, resetEpoch } = useProgressContext();

  const [answer, setAnswer] = useState("");
  const [result, setResult] = useState(() => {
    if (savedAttempts.some((a) => a.ok)) {
      return { ok: true, reason: "ok" };
    }
    if (savedAttempts.length >= MAX_ATTEMPTS) {
      return { ok: false, reason: "mismatch" };
    }
    return null;
  });
  const [attempts, setAttempts] = useState(savedAttempts.length);

  if (!task || typeof task.id === "undefined" || !task.answer) {
    return (
      <article className="card wrong" role="alert">
        <p>Ошибка данных задачи: отсутствуют обязательные поля.</p>
      </article>
    );
  }

  const isSolved = Boolean(result && result.ok);
  const outOfTries = attempts >= MAX_ATTEMPTS && !isSolved;
  const isLocked = isSolved || outOfTries;
  const stateClass = result
    ? result.ok
      ? "correct"
      : result.reason !== "not-a-number"
        ? "wrong"
        : ""
    : "";

  function handleSubmit(event) {
    event.preventDefault();
    if (isLocked) return;

    const res = checkNumeric(answer, task.answer.value, task.answer.tolerance);
    setResult(res);

    if (res.reason !== "not-a-number") {
      setAttempts((n) => n + 1);
      addAttempt(task.id, res.ok);
      if (res.ok) {
        setAnswer("");
      }
    }
  }

  return (
    <article
      key={`${task.id}-${resetEpoch}`}
      className={`card ${stateClass}`}
      id={`task-${task.id}`}
    >
      <TaskHeader
        id={task.id}
        title={task.title || "Без названия"}
        level={task.level || 1}
        topic={task.topic || "Общая тема"}
      />

      <p className="statement">{task.statement || "Условие отсутствует."}</p>

      {task.image && (
        <figure className="illustration">
          <img
            src={task.image}
            alt={`Иллюстрация к задаче: ${task.title}`}
          />
        </figure>
      )}

      {task.audio && (
        <audio className="task-audio" controls preload="metadata" src={task.audio}>
          Ваш браузер не поддерживает аудио.
        </audio>
      )}

      {task.video && (
        <video className="task-video" controls preload="metadata" src={task.video}>
          Ваш браузер не поддерживает видео.
        </video>
      )}

      <form className="answer-form" onSubmit={handleSubmit}>
        <label htmlFor={`ans-${task.id}`}>
          Ответ, {task.answer.unit || ""}
          <input
            id={`ans-${task.id}`}
            type="text"
            inputMode="decimal"
            value={answer}
            onChange={(e) => {
              setAnswer(e.target.value);
              if (result && result.reason === "not-a-number") {
                setResult(null);
              }
            }}
            disabled={isLocked}
            required
          />
        </label>
        <button type="submit" disabled={isLocked}>
          Проверить
        </button>
      </form>

      <p className="attempts-info">
        {isSolved
          ? `Задача решена (${formatAttemptsLabel(attempts, MAX_ATTEMPTS).toLowerCase()})`
          : formatAttemptsLabel(attempts, MAX_ATTEMPTS)}
      </p>

      {result && (
        <p className={`result ${stateClass}`} role="status" aria-live="polite">
          {result.reason === "not-a-number"
            ? "Введите число (например, 0,48)"
            : result.ok
              ? "Верно!"
              : outOfTries
                ? "Попытки исчерпаны (0 осталось). Изучите разбор."
                : `Неверно. Осталось попыток: ${MAX_ATTEMPTS - attempts}.`}
        </p>
      )}

      <HintBlock
        hint={task.hint}
        solution={task.solution}
        showSolution={outOfTries || isSolved}
      />
    </article>
  );
}