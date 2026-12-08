import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Panel from "../components/Panel";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import Filters from "../components/Filters";
import ExamMode from "../components/ExamMode";
import TaskHeader from "../components/TaskHeader";
import HintBlock from "../components/HintBlock";
import { useTasks } from "../hooks/useTasks";
import { useProgressContext } from "../context/ProgressContext";
import { filterTasks } from "../lib/tasks";
import { checkNumeric } from "../lib/check";
import { formatAttemptsLabel } from "../lib/format";
import { generateTaskVariant } from "../lib/variants";

const MAX_ATTEMPTS = 3;

function parseFiltersFromParams(searchParams) {
  return {
    search: searchParams.get("q") || "",
    subject: searchParams.get("subject") || "",
    topic: searchParams.get("topic") || "",
    level: Number(searchParams.get("level")) || 0,
  };
}

function buildSearchParams(filters) {
  const params = new URLSearchParams();
  if (filters.search?.trim()) params.set("q", filters.search.trim());
  if (filters.subject) params.set("subject", filters.subject);
  if (filters.topic) params.set("topic", filters.topic);
  if (Number(filters.level) > 0) params.set("level", String(filters.level));
  return params;
}

export default function TasksPage() {
  const { tasks, loading, error } = useTasks(`${import.meta.env.BASE_URL}data/tasks.json`);
  const { progress, addAttempt, resetEpoch } = useProgressContext();
  const [searchParams, setSearchParams] = useSearchParams();
  const [examMode, setExamMode] = useState(false);

  const filters = useMemo(
    () => parseFiltersFromParams(searchParams),
    [searchParams]
  );

  const filteredTasks = useMemo(
    () => filterTasks(tasks, filters),
    [tasks, filters]
  );

  function handleFiltersChange(updater) {
    const next = typeof updater === "function" ? updater(filters) : updater;
    setSearchParams(buildSearchParams(next), { replace: true });
  }

  function handleResetFilters() {
    setSearchParams({}, { replace: true });
  }

  function handleRandomTask() {
    if (!filteredTasks.length) return;
    const solvedIds = new Set(
      progress.attempts.filter((a) => a.ok).map((a) => Number(a.taskId))
    );
    const unsolved = filteredTasks.filter((t) => !solvedIds.has(t.id));
    const pool = unsolved.length > 0 ? unsolved : filteredTasks;
    const chosen = pool[Math.floor(Math.random() * pool.length)];
    document
      .getElementById(`task-${chosen.id}`)
      ?.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  if (loading) return <Loader message="Загрузка задач..." />;

  return (
    <Panel title="Задачи">
      <ErrorMessage message={error} />

      <div className="mode-bar">
        <button
          type="button"
          className={examMode ? "btn-secondary" : ""}
          onClick={() => setExamMode((prev) => !prev)}
          disabled={!tasks.length}
        >
          {examMode ? "Обычный режим" : "Режим «Контрольная»"}
        </button>
      </div>

      {examMode ? (
        <ExamMode tasks={tasks} onExit={() => setExamMode(false)} />
      ) : (
        <>
          <Filters
            value={filters}
            onChange={handleFiltersChange}
            onReset={handleResetFilters}
            tasks={tasks}
            onRandom={handleRandomTask}
          />

          <div className="cards">
            {filteredTasks.map((task) => {
              const taskAttempts = progress.attempts.filter(
                (a) => Number(a.taskId) === Number(task.id)
              );
              return (
                <InteractiveTaskCard
                  key={`${task.id}-${resetEpoch}`}
                  baseTask={task}
                  savedAttempts={taskAttempts}
                  onAttempt={addAttempt}
                />
              );
            })}
          </div>

          {!error && filteredTasks.length === 0 && (
            <p>По заданным условиям задач нет.</p>
          )}
        </>
      )}
    </Panel>
  );
}

function InteractiveTaskCard({ baseTask, savedAttempts, onAttempt }) {
  const [task, setTask] = useState(baseTask);
  const [answer, setAnswer] = useState("");
  const [result, setResult] = useState(() => {
    if (savedAttempts.some((a) => a.ok)) return { ok: true, reason: "ok" };
    if (savedAttempts.length >= MAX_ATTEMPTS) {
      return { ok: false, reason: "mismatch" };
    }
    return null;
  });
  const [attempts, setAttempts] = useState(savedAttempts.length);

  useEffect(() => {
    setTask(baseTask);
  }, [baseTask]);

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

  function handleSubmit(e) {
    e.preventDefault();
    if (isLocked) return;
    const res = checkNumeric(answer, task.answer.value, task.answer.tolerance);
    setResult(res);
    if (res.reason !== "not-a-number") {
      setAttempts((n) => n + 1);
      onAttempt(task.id, res.ok);
      if (res.ok) setAnswer("");
    }
  }

  function handleNewVariant() {
    setTask((prev) => generateTaskVariant(prev));
    setAnswer("");
    setResult(null);
    setAttempts(0);
  }

  return (
    <article className={`card ${stateClass}`} id={`task-${task.id}`}>
      <TaskHeader
        id={task.id}
        title={task.title}
        level={task.level}
        topic={task.topic}
      />
      <p className="statement">{task.statement}</p>

      {task.image && (
        <figure className="illustration">
          <img src={task.image} alt={`Иллюстрация к задаче: ${task.title}`} />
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
          Ответ, {task.answer.unit}
          <input
            id={`ans-${task.id}`}
            type="text"
            inputMode="decimal"
            value={answer}
            onChange={(e) => {
              setAnswer(e.target.value);
              if (result && result.reason === "not-a-number") setResult(null);
            }}
            disabled={isLocked}
            required
          />
        </label>
        <button type="submit" disabled={isLocked}>
          Проверить
        </button>
      </form>

      <div className="card-footer-actions">
        <button
          type="button"
          className="btn-secondary btn-sm"
          onClick={handleNewVariant}
        >
          Новый вариант
        </button>
        <Link to={`/task/${task.id}`} className="task-link">
          Открыть задачу
        </Link>
      </div>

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