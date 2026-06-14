import { useState } from "react";
import TaskForm from "./TaskForm.jsx";

const STATUS_COLORS = {
  pending: { bg: "rgba(245,166,35,0.12)", text: "#f5a623" },
  "in-progress": { bg: "rgba(124,106,247,0.15)", text: "#a091ff" },
  completed: { bg: "rgba(62,207,142,0.12)", text: "#3ecf8e" },
};

const PRIORITY_DOT = {
  low: "#3ecf8e",
  medium: "#f5a623",
  high: "#f05f7a",
};

const STATUS_LABELS = {
  pending: "Pending",
  "in-progress": "In progress",
  completed: "Completed",
};

export default function TaskItem({ task, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const status = STATUS_COLORS[task.status] ?? STATUS_COLORS.pending;

  async function handleUpdate(payload) {
    await onUpdate(task.id, payload);
    setEditing(false);
  }

  async function handleDelete() {
    if (!confirm(`Delete "${task.title}"?`)) return;
    setDeleting(true);
    try {
      await onDelete(task.id);
    } finally {
      setDeleting(false);
    }
  }

  if (editing) {
    return (
      <TaskForm
        initialValues={{
          title: task.title,
          description: task.description ?? "",
          status: task.status,
          priority: task.priority,
          due_date: task.due_date ?? "",
        }}
        onSubmit={handleUpdate}
        onCancel={() => setEditing(false)}
      />
    );
  }

  return (
    <article style={styles.card}>
      {/* Header row */}
      <div style={styles.header}>
        <div style={styles.titleRow}>
          <span
            style={{
              ...styles.priorityDot,
              background: PRIORITY_DOT[task.priority],
            }}
            title={`${task.priority} priority`}
          />
          <h3
            style={{
              ...styles.title,
              textDecoration:
                task.status === "completed" ? "line-through" : "none",
              opacity: task.status === "completed" ? 0.5 : 1,
            }}
          >
            {task.title}
          </h3>
        </div>

        <span
          style={{ ...styles.badge, background: status.bg, color: status.text }}
        >
          {STATUS_LABELS[task.status]}
        </span>
      </div>

      {/* Description */}
      {task.description && <p style={styles.description}>{task.description}</p>}

      {/* Footer */}
      <div style={styles.footer}>
        <span style={styles.meta}>
          {task.due_date
            ? `Due ${new Date(task.due_date + "T00:00:00").toLocaleDateString(undefined, { month: "short", day: "numeric" })}`
            : "No due date"}
        </span>

        <div style={styles.actions}>
          <button
            onClick={() => setEditing(true)}
            style={styles.editBtn}
            title="Edit task"
          >
            Edit
          </button>
          <button
            onClick={handleDelete}
            disabled={deleting}
            style={styles.deleteBtn}
            title="Delete task"
          >
            {deleting ? "…" : "Delete"}
          </button>
        </div>
      </div>
    </article>
  );
}

const styles = {
  card: {
    background: "#17171d",
    border: "1px solid #2a2a36",
    borderRadius: 12,
    padding: "1rem 1.1rem",
    transition: "border-color 0.18s",
  },
  header: {
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: "0.75rem",
    marginBottom: "0.4rem",
  },
  titleRow: {
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
    flex: 1,
    minWidth: 0,
  },
  priorityDot: {
    flexShrink: 0,
    width: 8,
    height: 8,
    borderRadius: "50%",
  },
  title: {
    fontFamily: "'Syne', sans-serif",
    fontWeight: 700,
    fontSize: "0.97rem",
    color: "#e8e8f0",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
  },
  badge: {
    flexShrink: 0,
    borderRadius: 6,
    fontSize: "0.72rem",
    fontWeight: 600,
    padding: "0.2rem 0.55rem",
    whiteSpace: "nowrap",
  },
  description: {
    color: "#7b7b96",
    fontSize: "0.85rem",
    lineHeight: 1.5,
    marginBottom: "0.75rem",
    paddingLeft: "1.25rem",
  },
  footer: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: "0.6rem",
  },
  meta: {
    color: "#7b7b96",
    fontSize: "0.78rem",
  },
  actions: {
    display: "flex",
    gap: "0.4rem",
  },
  editBtn: {
    background: "transparent",
    border: "1px solid #2a2a36",
    borderRadius: 6,
    color: "#a091ff",
    cursor: "pointer",
    fontFamily: "'Inter', sans-serif",
    fontSize: "0.78rem",
    fontWeight: 600,
    padding: "0.25rem 0.65rem",
    transition: "border-color 0.18s",
  },
  deleteBtn: {
    background: "transparent",
    border: "1px solid transparent",
    borderRadius: 6,
    color: "#f05f7a",
    cursor: "pointer",
    fontFamily: "'Inter', sans-serif",
    fontSize: "0.78rem",
    fontWeight: 600,
    padding: "0.25rem 0.65rem",
    transition: "background 0.18s",
  },
};
