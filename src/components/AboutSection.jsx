export default function AboutSection() {
  return (
    <section id="about" className="about-section">
      <h2>О проекте</h2>

      <article className="card">
        <h3>О тренажёре</h3>
        <p>
          Этот тренажёр предназначен для учащихся <strong>8 класса</strong> для
          отработки задач по теме «Электричество: закон Ома, соединения
          проводников».
        </p>
        <p>Автор: Леляков Е.Н., группа 5118241, специальность ФМО.</p>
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
    </section>
  );
}