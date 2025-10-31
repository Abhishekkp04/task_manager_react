const { useState, useEffect, useMemo } = React;

function uid() {
  return (
    Date.now().toString(36) + Math.random().toString(36).slice(2, 8)
  );
}

function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("tm_tasks") || "[]");
      setTasks(saved);
    } catch {}
  }, []);

  useEffect(() => {
    localStorage.setItem("tm_tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (title) => {
    const t = title.trim();
    if (!t) return;
    setTasks((prev) => [{ id: uid(), title: t, completed: false }, ...prev]);
  };

  const toggleTask = (id) =>
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );

  const deleteTask = (id) =>
    setTasks((prev) => prev.filter((t) => t.id !== id));

  const clearCompleted = () =>
    setTasks((prev) => prev.filter((t) => !t.completed));

  const filtered = useMemo(
    () =>
      tasks.filter((t) => {
        if (filter === "active" && t.completed) return false;
        if (filter === "completed" && !t.completed) return false;
        if (query && !t.title.toLowerCase().includes(query.toLowerCase())) return false;
        return true;
      }),
    [tasks, filter, query]
  );

  const remaining = tasks.filter((t) => !t.completed).length;

  return (
    <div className="container">
      <h1>Task Manager</h1>
      <TaskForm onAdd={addTask} />

      <div className="toolbar">
        <div className="filters" role="group" aria-label="filters">
          {["all", "active", "completed"].map((f) => (
            <button
              key={f}
              className={filter === f ? "active" : ""}
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
            >
              {f[0].toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
        <input
          className="search"
          placeholder="Search…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <TaskList tasks={filtered} onToggle={toggleTask} onDelete={deleteTask} />

      <div className="footer">
        <span>
          {remaining} item{remaining !== 1 ? "s" : ""} left
        </span>
        <button
          className="danger"
          onClick={clearCompleted}
          disabled={!tasks.some((t) => t.completed)}
        >
          Clear completed
        </button>
      </div>
    </div>
  );
}

function TaskForm({ onAdd }) {
  const [title, setTitle] = useState("");
  return (
    <form
      className="task-form"
      onSubmit={(e) => {
        e.preventDefault();
        onAdd(title);
        setTitle("");
      }}
    >
      <input
        autoFocus
        aria-label="Task title"
        placeholder="What needs to be done?"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button type="submit">Add</button>
    </form>
  );
}

function TaskList({ tasks, onToggle, onDelete }) {
  if (!tasks.length) return <p className="empty">No tasks to show.</p>;
  return (
    <ul className="task-list">
      {tasks.map((t) => (
        <li key={t.id} className={t.completed ? "completed" : ""}>
          <label>
            <input
              type="checkbox"
              checked={t.completed}
              onChange={() => onToggle(t.id)}
            />
            <span>{t.title}</span>
          </label>
          <button
            className="icon danger"
            title="Delete"
            onClick={() => onDelete(t.id)}
          >
            ✕
          </button>
        </li>
      ))}
    </ul>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
