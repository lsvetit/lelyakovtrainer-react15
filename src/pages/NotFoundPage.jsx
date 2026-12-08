import { Link } from "react-router-dom";
import Panel from "../components/Panel";

export default function NotFoundPage() {
  return (
    <Panel title="404 — Страница не найдена">
      <p>Запрошенный маршрут не существует или был перемещён.</p>
      <p>
        <Link to="/">Перейти на главную страницу с задачами</Link>
      </p>
    </Panel>
  );
}