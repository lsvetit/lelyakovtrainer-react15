function pickInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function round2(num) {
  return Math.round(num * 100) / 100;
}

export function generateTaskVariant(task) {
  const titleLower = (task.title || "").toLowerCase();
  const topicLower = (task.topic || "").toLowerCase();

  if (topicLower.includes("последоват")) {
    const r1 = pickInt(2, 15);
    const r2 = pickInt(3, 18);
    const total = r1 + r2;
    return {
      ...task,
      statement: `Два резистора (${r1} Ом и ${r2} Ом) соединены последовательно. Найдите общее сопротивление цепи.`,
      answer: { value: total, unit: "Ом", tolerance: 0.01 },
      hint: "При последовательном соединении сопротивления складываются: R = R1 + R2.",
      solution: `R = ${r1} + ${r2} = ${total} Ом.`,
    };
  }

  if (topicLower.includes("параллель")) {
    const r1 = pickInt(4, 18);
    const r2 = pickInt(4, 18);
    const total = round2((r1 * r2) / (r1 + r2));
    return {
      ...task,
      statement: `Два резистора (${r1} Ом и ${r2} Ом) соединены параллельно. Найдите общее сопротивление (округлите до сотых).`,
      answer: { value: total, unit: "Ом", tolerance: 0.05 },
      hint: "При параллельном соединении: R = (R1 · R2) / (R1 + R2).",
      solution: `R = (${r1} · ${r2}) / (${r1} + ${r2}) ≈ ${total} Ом.`,
    };
  }

  if (titleLower.includes("сила тока")) {
    const r = pickInt(10, 50);
    const i = round2(pickInt(2, 12) * 0.1);
    const u = round2(i * r);
    const ans = round2(u / r);
    return {
      ...task,
      statement: `К участку цепи сопротивлением ${r} Ом приложено напряжение ${u} В. Найдите силу тока (в амперах).`,
      answer: { value: ans, unit: "А", tolerance: 0.02 },
      hint: "По закону Ома для участка цепи: I = U / R.",
      solution: `I = ${u} / ${r} = ${ans} А.`,
    };
  }

  if (titleLower.includes("напряжен")) {
    const r = pickInt(5, 30);
    const i = round2(pickInt(2, 15) * 0.1);
    const u = round2(i * r);
    return {
      ...task,
      statement: `Сила тока в проводнике равна ${i} А, сопротивление проводника ${r} Ом. Найдите напряжение.`,
      answer: { value: u, unit: "В", tolerance: 0.02 },
      hint: "Из закона Ома выразите напряжение: U = I · R.",
      solution: `U = ${i} · ${r} = ${u} В.`,
    };
  }

  if (titleLower.includes("сопротивл")) {
    const r = pickInt(4, 40);
    const i = round2(pickInt(2, 10) * 0.1);
    const u = round2(i * r);
    return {
      ...task,
      statement: `При напряжении ${u} В сила тока в проводнике равна ${i} А. Найдите сопротивление проводника.`,
      answer: { value: r, unit: "Ом", tolerance: 0.02 },
      hint: "Из закона Ома выразите сопротивление: R = U / I.",
      solution: `R = ${u} / ${i} = ${r} Ом.`,
    };
  }

  const factor = 1 + pickInt(1, 3) * 0.1;
  const newVal = round2((Number(task.answer?.value) || 1) * factor);
  return {
    ...task,
    statement: `${task.statement} (Новый вариант: расчётное значение обновлено).`,
    answer: {
      ...(task.answer || { unit: "", tolerance: 0.02 }),
      value: newVal,
    },
  };
}