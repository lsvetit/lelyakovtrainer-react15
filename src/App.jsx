import { useCallback } from "react";
import Header from "./components/Header";
import Filters from "./components/Filters";
import TaskList from "./components/TaskList";
import StatsPanel from "./components/StatsPanel";
import AboutSection from "./components/AboutSection";
import Loader from "./components/Loader";
import ErrorMessage from "./components/ErrorMessage";
import Panel from "./components/Panel";
import { useTasks } from "./hooks/useTasks";
import { useFilteredTasks } from "./hooks/useFilteredTasks";
import { useProgressContext } from "./context/ProgressContext";

export default function App() {
  const { tasks, loading, error } = useTasks("data/tasks.json");
  const { filters, setFilters, resetFilters, filteredTasks } =
    useFilteredTasks(tasks);
  const { progress } = useProgressContext();

  const handleRandomTask = useCallback(() => {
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
  }, [filteredTasks, progress.attempts]);

  if (loading) return <Loader message="Загрузка задач..." />;

  return (
    <>
      <a href="#tasks" className="skip-link">Перейти к содержанию</a>
      <div className="layout">
        <Header title="Тренажёр: Закон Ома" />
        <nav id="sidebar" aria-label="Оглавление">
          <h2>Задачи</h2>
          <ul>
            {filteredTasks.slice(0, 6).map((task) => (
              <li key={task.id}><a href={`#task-${task.id}`}>{task.title}</a></li>
            ))}
          </ul>
        </nav>
        <main id="tasks">
          <Panel title="Задачи">
            <ErrorMessage message={error} />
            <Filters
              value={filters}
              onChange={setFilters}
              onReset={resetFilters}
              tasks={tasks}
              onRandom={handleRandomTask}
            />
            <TaskList
              tasks={filteredTasks}
              emptyMessage={!error ? "По заданным условиям задач нет." : ""}
            />
          </Panel>
          <Panel id="stats" title="Мои результаты"><StatsPanel tasks={tasks} /></Panel>
          <AboutSection />
        </main>
        <footer><p><small>Автор: Леляков Е.Н., группа 5118241, 2026</small></p></footer>
      </div>
      <a href="#" className="scroll-top" title="Наверх" aria-label="Наверх">↑</a>
    </>
  );
}