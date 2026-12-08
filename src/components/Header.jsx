// src/components/Header.jsx
import { useState } from "react";
import Timer from "./Timer";
import { useThemeContext } from "../context/ThemeContext";

export default function Header({ title = "Тренажёр" }) {
  const [showTimer, setShowTimer] = useState(true);
  const { theme, toggleTheme } = useThemeContext();

  return (
    <header>
      <h1>{title}</h1>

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
          <ul>
            <li><a href="#tasks">Задачи</a></li>
            <li><a href="#stats">Результаты</a></li>
            <li><a href="#about">О проекте</a></li>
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
  );
}