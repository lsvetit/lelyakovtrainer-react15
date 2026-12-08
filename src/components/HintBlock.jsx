export default function HintBlock({ hint, solution, showSolution = false }) {
  return (
    <div className="hint-block">
      <details className="hint">
        <summary>Подсказка</summary>
        <p>{hint || "Подсказки нет"}</p>
      </details>

      {solution && showSolution && (
        <details className="solution" open>
          <summary>Разбор</summary>
          <p>{solution}</p>
        </details>
      )}
    </div>
  );
}