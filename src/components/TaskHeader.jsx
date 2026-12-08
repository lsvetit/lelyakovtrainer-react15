export default function TaskHeader({ id, title, level, topic }) {
  return (
    <div className="card-header">
      <span className="badge" title={`Тема: ${topic}`}>
        Ур. {level}
      </span>
      <h3>
        {id}. {title}
      </h3>
    </div>
  );
}