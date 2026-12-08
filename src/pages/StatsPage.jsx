import Panel from "../components/Panel";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import StatsPanel from "../components/StatsPanel";
import { useTasks } from "../hooks/useTasks";

export default function StatsPage() {
  const { tasks, loading, error } = useTasks(`${import.meta.env.BASE_URL}data/tasks.json`);

  if (loading) return <Loader message="Загрузка статистики..." />;

  return (
    <Panel id="stats" title="Мои результаты">
      <ErrorMessage message={error} />
      <StatsPanel tasks={tasks} />
    </Panel>
  );
}