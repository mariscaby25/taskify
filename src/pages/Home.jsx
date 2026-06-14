import { useState, useEffect, useCallback } from "react";
import TaskForm from "../components/TaskForm.jsx";
import TaskList from "../components/TaskList.jsx";
import {
  fetchTasks,
  createTask,
  updateTask,
  deleteTask,
} from "../services/supabaseClient.js";

export default function Home() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  /* ── Load tasks on mount ─────────────────────────────── */
  const loadTasks = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setTasks(await fetchTasks());
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  /* ── CRUD handlers ───────────────────────────────────── */
  async function handleCreate(payload) {
    const created = await createTask(payload);
    setTasks((prev) => [created, ...prev]);
  }

  async function handleUpdate(id, payload) {
    const updated = await updateTask(id, payload);
    setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
  }

  async function handleDelete(id) {
    await deleteTask(id);
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  /* ── Derived stats ───────────────────────────────────── */
  const done = tasks.filter((t) => t.status === "completed").length;
  const total = tasks.length;
  const pct = total === 0 ? 0 : Math.round((done / total) * 100);

  return (
    <div style={styles.page}>
      {/* ── Header ──────────────────────────────────────── */}
      <header style={styles.header}>
        <div>
          <h1 style={styles.logo}>Taskify</h1>
          <p style={styles.tagline}>Keep it moving.</p>
        </div>

        {total > 0 && (
          <div style={styles.progress} aria-label={`${pct}% complete`}>
            <div style={styles.progressMeta}>
              <span style={styles.progressLabel}>
                {done}/{total} done
              </span>
              <span style={styles.progressPct}>{pct}%</span>
            </div>
            <div style={styles.progressTrack}>
              <div style={{ ...styles.progressBar, width: `${pct}%` }} />
            </div>
          </div>
        )}
      </header>

      {/* ── Main layout ─────────────────────────────────── */}
      <main style={styles.main}>
        {/* Sidebar: new-task form */}
        <aside style={styles.aside}>
          <TaskForm onSubmit={handleCreate} />
        </aside>

        {/* Content: task list */}
        <div style={styles.content}>
          {loading && <p style={styles.stateMsg}>Loading tasks…</p>}

          {!loading && error && (
            <div style={styles.errorBox}>
              <strong>Something went wrong:</strong> {error}
              <button onClick={loadTasks} style={styles.retryBtn}>
                Retry
              </button>
            </div>
          )}

          {!loading && !error && (
            <TaskList
              tasks={tasks}
              onUpdate={handleUpdate}
              onDelete={handleDelete}
              filter={filter}
              onFilterChange={setFilter}
            />
          )}
        </div>
      </main>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    maxWidth: 1100,
    margin: "0 auto",
    padding: "2rem 1.25rem",
  },
  header: {
    display: "flex",
    alignItems: "flex-end",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: "1rem",
    marginBottom: "2rem",
    paddingBottom: "1.5rem",
    borderBottom: "1px solid #2a2a36",
  },
  logo: {
    fontFamily: "'Syne', sans-serif",
    fontWeight: 800,
    fontSize: "2.2rem",
    background: "linear-gradient(135deg, #e8e8f0 30%, #7c6af7)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    lineHeight: 1.1,
  },
  tagline: {
    color: "#7b7b96",
    fontSize: "0.9rem",
    marginTop: "0.2rem",
  },
  progress: {
    minWidth: 180,
  },
  progressMeta: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "0.35rem",
  },
  progressLabel: {
    color: "#7b7b96",
    fontSize: "0.78rem",
  },
  progressPct: {
    color: "#a091ff",
    fontSize: "0.78rem",
    fontWeight: 600,
  },
  progressTrack: {
    background: "#2a2a36",
    borderRadius: 4,
    height: 6,
    overflow: "hidden",
    width: 180,
  },
  progressBar: {
    background: "linear-gradient(90deg, #7c6af7, #a091ff)",
    borderRadius: 4,
    height: "100%",
    transition: "width 0.4s ease",
  },
  main: {
    display: "grid",
    gridTemplateColumns: "340px 1fr",
    gap: "1.5rem",
    alignItems: "start",
  },
  aside: {
    position: "sticky",
    top: "1.5rem",
  },
  content: {
    minWidth: 0,
  },
  stateMsg: {
    color: "#7b7b96",
    fontSize: "0.9rem",
    padding: "2rem 0",
    textAlign: "center",
  },
  errorBox: {
    background: "rgba(240,95,122,0.08)",
    border: "1px solid #f05f7a",
    borderRadius: 10,
    color: "#f05f7a",
    display: "flex",
    alignItems: "center",
    gap: "0.75rem",
    flexWrap: "wrap",
    fontSize: "0.88rem",
    padding: "0.85rem 1rem",
  },
  retryBtn: {
    background: "transparent",
    border: "1px solid #f05f7a",
    borderRadius: 6,
    color: "#f05f7a",
    cursor: "pointer",
    fontFamily: "'Inter', sans-serif",
    fontSize: "0.8rem",
    padding: "0.25rem 0.75rem",
  },
};
