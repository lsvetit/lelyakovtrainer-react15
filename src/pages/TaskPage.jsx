import { Link, useParams } from "react-router-dom";
import Panel from "../components/Panel";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import TaskCard from "../components/TaskCard";
import { useTasks } from "../hooks/useTasks";
import { useProgressContext } from "../context/ProgressContext";

export default function TaskPage() {
  const { id } = useParams();
  const { tasks, loading, error } = useTasks(`${import.meta.env.BASE_URL}data/tasks.json`);
  const { progress } = useProgressContext();

  if (loading) return <Loader message="Загрузка задачи..." />;

  const task = tasks.find((item) => String(item.id) === String(id));

  if (!task) {
    return (
      <Panel title="Задача не найдена">
        <ErrorMessage
          message={error || `Задача с номером «${id}» в банке задач отсутствует.`}
        />
        <p>
          <Link to="/">Вернуться к списку задач</Link>
        </p>
      </Panel>
    );
  }

  const savedAttempts = progress.attempts.filter(
    (a) => Number(a.taskId) === Number(task.id)
  );

  return (
    <Panel title={`Задача №${task.id}`}>
      <p>
        <Link to="/">← Все задачи</Link>
      </p>
      <TaskCard task={task} savedAttempts={savedAttempts} />
    </Panel>
  );
}