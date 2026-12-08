export function filterTasks(tasks, { search = "", subject = "", topic = "", level = 0 } = {}) {
  const query = String(search).trim().toLowerCase();
  return tasks
    .filter((t) => !subject || t.subject === subject)
    .filter((t) => !topic || t.topic === topic)
    .filter((t) => !level || t.level === Number(level))
    .filter((t) => {
      if (!query) return true;
      return (
        t.statement.toLowerCase().includes(query) ||
        t.title.toLowerCase().includes(query)
      );
    });
}

export function topicsOf(tasks) {
  return [...new Set(tasks.map((t) => t.topic))].sort((a, b) =>
    a.localeCompare(b, "ru")
  );
}

export function countByTopic(tasks) {
  return tasks.reduce((acc, t) => {
    acc[t.topic] = (acc[t.topic] ?? 0) + 1;
    return acc;
  }, {});
}

export function averageLevel(tasks) {
  if (!tasks.length) return 0;
  const sum = tasks.reduce((acc, t) => acc + t.level, 0);
  return Number((sum / tasks.length).toFixed(1));
}