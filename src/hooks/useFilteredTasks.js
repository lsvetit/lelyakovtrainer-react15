import { useCallback, useMemo } from "react";
import { filterTasks } from "../lib/tasks";
import { useLocalStorage } from "./useLocalStorage";

const INITIAL_FILTERS = {
  search: "",
  subject: "",
  topic: "",
  level: 0,
};

export function useFilteredTasks(tasks) {
  const [filters, setFilters] = useLocalStorage(
    "trainer: filters",
    INITIAL_FILTERS
  );

  const filteredTasks = useMemo(
    () => filterTasks(tasks, filters),
    [tasks, filters]
  );

  const resetFilters = useCallback(() => {
    setFilters(INITIAL_FILTERS);
  }, [setFilters]);

  return {
    filters,
    setFilters,
    resetFilters,
    filteredTasks,
  };
}