import { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import Timer from "./Timer";
import { useThemeContext } from "../context/ThemeContext";

const navClass = ({ isActive }) => (isActive ? "nav-link active" : "nav-link");

export default function Layout() {
  const [showTimer, setShowTimer] = useState(true);
  const { theme, toggleTheme } = useThemeContext();

  return (
    <>
      <a href="#main-content" className="skip-link">
        Перейти к содержанию
      </a>

      <div className="layout layout--single-col">
        <header>
          <h1>Тренажёр: Закон Ома</h1>

          <div className="header-controls">
            <div className="header-timer">
              {showTimer && <Timer />}
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setShowTimer((prev) => !prev)}
              >
                {showTimer ? "Скрыть таймер" : "Показать таймер"}
              </button>
            </div>

            <nav aria-label="Основная навигация">
              <ul className="nav-list">
                <li>
                  <NavLink to="/" end className={navClass}>
                    Задачи
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/stats" className={navClass}>
                    Результаты
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/about" className={navClass}>
                    О проекте
                  </NavLink>
                </li>
              </ul>
            </nav>

            <button
              type="button"
              className="btn-secondary"
              onClick={toggleTheme}
              aria-label="Переключить тему оформления"
            >
              {theme === "dark" ? "Светлая тема" : "Тёмная тема"}
            </button>
          </div>
        </header>

        <main id="main-content">
          <Outlet />
        </main>

        <footer>
          <p>
            <small>Автор: Леляков Е.Н., группа 5118241, 2026</small>
          </p>
        </footer>
      </div>

      <a href="#" className="scroll-top" title="Наверх" aria-label="Наверх">
        ↑
      </a>
    </>
  );
}