import { useProgressContext } from "../context/ProgressContext";
import TaskCard from "./TaskCard";

export default function TaskList({ tasks = [], emptyMessage = "Задач нет." }) {
  const { progress, resetEpoch } = useProgressContext();

  if (!tasks.length) {
    return <p>{emptyMessage}</p>;
  }

  return (
    <div className="cards">
      {tasks.map((task) => {
        const taskAttempts = progress.attempts.filter(
          (a) => Number(a.taskId) === Number(task.id)
        );
        return (
          <TaskCard
            key={`${task.id}-${resetEpoch}`}
            task={task}
            savedAttempts={taskAttempts}
          />
        );
      })}
    </div>
  );
}