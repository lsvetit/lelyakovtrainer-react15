import Panel from "../components/Panel";

export default function AboutPage() {
  return (
    <Panel id="about" title="О проекте">
      <article className="card">
        <h3>Назначение и целевой класс</h3>
        <p>
          Тренажёр предназначен для учащихся <strong>8 класса</strong> для
          отработки практических навыков по теме «Электричество: закон Ома,
          последовательное и параллельное соединение проводников».
        </p>
      </article>

      <article className="card" style={{ marginTop: "1.25rem" }}>
        <h3>Источники задач</h3>
        <p>
          Условия задач составлены на основе школьного курса физики (8 класс) и
          учебных пособий по электродинамике, а также дополнены генератором
          индивидуальных числовых вариантов.
        </p>
      </article>

      <article className="card" style={{ marginTop: "1.25rem" }}>
        <h3>Инструкция для учителя</h3>
        <p>
          Для тематической подборки используйте параметры адресной строки —
          например, <code>/?level=2&amp;topic=Последовательное%20соединение</code> —
          и отправьте ссылку ученикам. Для проверки понимания на уроке можно
          включить режим «Контрольная» с таймером и скрытыми подсказками.
        </p>
      </article>

      <article className="card" style={{ marginTop: "1.25rem" }}>
        <h3>Хранение данных, автор и год</h3>
        <p>
          Попытки решения, выбранные фильтры и тема оформления сохраняются
          локально в браузере ученика (<code>localStorage</code>) без отправки
          персональных данных на внешний сервер.
        </p>
        <p>Автор: Леляков Е.Н., группа 5118241, ФМО. Год: 2026.</p>
      </article>

      <article className="card" style={{ marginTop: "1.25rem" }}>
        <h3>Интерактивная модель: Закон Ома (PhET)</h3>
        <iframe
          src="https://phet.colorado.edu/sims/html/ohms-law/latest/ohms-law_ru.html"
          width="100%"
          height="600"
          loading="lazy"
          title="Интерактивная модель: закон Ома (PhET)"
          sandbox="allow-scripts allow-same-origin"
          className="phet-iframe"
        >
          Ваш браузер не поддерживает iframe.
        </iframe>
      </article>
    </Panel>
  );
}