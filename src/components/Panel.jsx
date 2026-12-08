// src/components/Panel.jsx
export default function Panel({ title, id, children }) {
  return (
    <section id={id} className="panel">
      {title && <h2>{title}</h2>}
      {children}
    </section>
  );
}