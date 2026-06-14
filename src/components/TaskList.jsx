import TaskItem from "./TaskItem.jsx";

const FILTER_TABS = [
  { key: "all", label: "All" },
  { key: "pending", label: "Pending" },
  { key: "in-progress", label: "In progress" },
  { key: "completed", label: "Completed" },
];

export default function TaskList({
  tasks,
  onUpdate,
  onDelete,
  filter,
  onFilterChange,
}) {
  const visible =
    filter === "all" ? tasks : tasks.filter((t) => t.status === filter);

  return (
    <section>
      {/* Filter tabs */}
      <div style={styles.tabs} role="tablist">
        {FILTER_TABS.map((tab) => {
          const count =
            tab.key === "all"
              ? tasks.length
              : tasks.filter((t) => t.status === tab.key).length;

          return (
            <button
              key={tab.key}
              role="tab"
              aria-selected={filter === tab.key}
              onClick={() => onFilterChange(tab.key)}
              style={{
                ...styles.tab,
                ...(filter === tab.key ? styles.tabActive : {}),
              }}
            >
              {tab.label}
              <span
                style={{
                  ...styles.count,
                  ...(filter === tab.key ? styles.countActive : {}),
                }}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Task cards */}
      {visible.length === 0 ? (
        <EmptyState filter={filter} />
      ) : (
        <ul style={styles.list}>
          {visible.map((task) => (
            <li key={task.id} style={{ listStyle: "none" }}>
              <TaskItem task={task} onUpdate={onUpdate} onDelete={onDelete} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function EmptyState({ filter }) {
  const messages = {
    all: { title: "No tasks yet", sub: "Add one above to get started." },
    pending: { title: "Nothing pending", sub: "All clear here." },
    "in-progress": {
      title: "Nothing in progress",
      sub: "Pick a task and move it here.",
    },
    completed: {
      title: "No completed tasks",
      sub: "Finish something — you've got this.",
    },
  };
  const { title, sub } = messages[filter] ?? messages.all;

  return (
    <div style={styles.empty}>
      <span style={styles.emptyIcon}>◎</span>
      <p style={styles.emptyTitle}>{title}</p>
      <p style={styles.emptySub}>{sub}</p>
    </div>
  );
}

const styles = {
  tabs: {
    display: "flex",
    gap: "0.25rem",
    marginBottom: "1.1rem",
    borderBottom: "1px solid #2a2a36",
    paddingBottom: "0",
  },
  tab: {
    background: "transparent",
    border: "none",
    borderBottom: "2px solid transparent",
    color: "#7b7b96",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: "0.4rem",
    fontFamily: "'Inter', sans-serif",
    fontSize: "0.85rem",
    fontWeight: 500,
    padding: "0.5rem 0.75rem",
    marginBottom: "-1px",
    transition: "color 0.18s, border-color 0.18s",
  },
  tabActive: {
    color: "#e8e8f0",
    borderBottomColor: "#7c6af7",
  },
  count: {
    background: "#2a2a36",
    borderRadius: 20,
    color: "#7b7b96",
    fontSize: "0.7rem",
    fontWeight: 600,
    padding: "0.05rem 0.45rem",
  },
  countActive: {
    background: "rgba(124,106,247,0.2)",
    color: "#a091ff",
  },
  list: {
    display: "flex",
    flexDirection: "column",
    gap: "0.6rem",
  },
  empty: {
    textAlign: "center",
    padding: "3rem 1rem",
    color: "#7b7b96",
  },
  emptyIcon: {
    display: "block",
    fontSize: "2rem",
    marginBottom: "0.75rem",
    opacity: 0.4,
  },
  emptyTitle: {
    fontFamily: "'Syne', sans-serif",
    fontWeight: 700,
    fontSize: "1rem",
    color: "#e8e8f0",
    marginBottom: "0.25rem",
  },
  emptySub: {
    fontSize: "0.85rem",
  },
};
