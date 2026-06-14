import { useState, useEffect } from "react";
import { validateTask, sanitizeTask } from "../utils/validators.js";

const EMPTY = {
  title: "",
  description: "",
  status: "pending",
  priority: "medium",
  due_date: "",
};

export default function TaskForm({ onSubmit, initialValues = null, onCancel }) {
  const [fields, setFields] = useState(initialValues ?? EMPTY);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setFields(initialValues ?? EMPTY);
    setErrors({});
  }, [initialValues]);

  function handleChange(e) {
    const { name, value } = e.target;
    setFields((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const { valid, errors: errs } = validateTask(fields);
    if (!valid) {
      setErrors(errs);
      return;
    }

    setLoading(true);
    try {
      await onSubmit(sanitizeTask(fields));
      setFields(EMPTY);
      setErrors({});
    } catch (err) {
      setErrors({ form: err.message });
    } finally {
      setLoading(false);
    }
  }

  const isEditing = !!initialValues;

  return (
    <form onSubmit={handleSubmit} noValidate style={styles.form}>
      <h2 style={styles.heading}>{isEditing ? "Edit task" : "New task"}</h2>

      {errors.form && <p style={styles.formError}>{errors.form}</p>}

      {/* Title */}
      <Field label="Title *" error={errors.title}>
        <input
          name="title"
          value={fields.title}
          onChange={handleChange}
          placeholder="What needs doing?"
          style={{
            ...styles.input,
            ...(errors.title ? styles.inputError : {}),
          }}
          maxLength={255}
        />
      </Field>

      {/* Description */}
      <Field label="Description" error={errors.description}>
        <textarea
          name="description"
          value={fields.description}
          onChange={handleChange}
          placeholder="Optional details…"
          rows={3}
          style={{ ...styles.input, resize: "vertical" }}
        />
      </Field>

      {/* Status + Priority row */}
      <div style={styles.row}>
        <Field label="Status" error={errors.status} style={{ flex: 1 }}>
          <select
            name="status"
            value={fields.status}
            onChange={handleChange}
            style={styles.input}
          >
            <option value="pending">Pending</option>
            <option value="in-progress">In progress</option>
            <option value="completed">Completed</option>
          </select>
        </Field>

        <Field label="Priority" error={errors.priority} style={{ flex: 1 }}>
          <select
            name="priority"
            value={fields.priority}
            onChange={handleChange}
            style={styles.input}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </Field>
      </div>

      {/* Due date */}
      <Field label="Due date" error={errors.due_date}>
        <input
          name="due_date"
          type="date"
          value={fields.due_date ?? ""}
          onChange={handleChange}
          style={{ ...styles.input, colorScheme: "dark" }}
        />
      </Field>

      {/* Actions */}
      <div style={styles.actions}>
        {isEditing && (
          <button type="button" onClick={onCancel} style={styles.cancelBtn}>
            Cancel
          </button>
        )}
        <button type="submit" disabled={loading} style={styles.submitBtn}>
          {loading ? "Saving…" : isEditing ? "Save changes" : "Add task"}
        </button>
      </div>
    </form>
  );
}

function Field({ label, error, children, style }) {
  return (
    <div style={{ marginBottom: "1rem", ...style }}>
      <label style={styles.label}>{label}</label>
      {children}
      {error && <span style={styles.errorMsg}>{error}</span>}
    </div>
  );
}

const styles = {
  form: {
    background: "#17171d",
    border: "1px solid #2a2a36",
    borderRadius: 12,
    padding: "1.5rem",
  },
  heading: {
    fontFamily: "'Syne', sans-serif",
    fontWeight: 800,
    fontSize: "1.1rem",
    marginBottom: "1.25rem",
    color: "#e8e8f0",
  },
  label: {
    display: "block",
    fontSize: "0.78rem",
    fontWeight: 600,
    color: "#7b7b96",
    textTransform: "uppercase",
    letterSpacing: "0.06em",
    marginBottom: "0.35rem",
  },
  input: {
    width: "100%",
    background: "#0f0f12",
    border: "1px solid #2a2a36",
    borderRadius: 8,
    color: "#e8e8f0",
    fontFamily: "'Inter', sans-serif",
    fontSize: "0.92rem",
    padding: "0.55rem 0.75rem",
    outline: "none",
    transition: "border-color 0.18s",
  },
  inputError: {
    borderColor: "#f05f7a",
  },
  errorMsg: {
    display: "block",
    color: "#f05f7a",
    fontSize: "0.78rem",
    marginTop: "0.3rem",
  },
  formError: {
    background: "rgba(240,95,122,0.1)",
    border: "1px solid #f05f7a",
    borderRadius: 8,
    color: "#f05f7a",
    fontSize: "0.85rem",
    padding: "0.6rem 0.85rem",
    marginBottom: "1rem",
  },
  row: {
    display: "flex",
    gap: "0.75rem",
  },
  actions: {
    display: "flex",
    gap: "0.6rem",
    justifyContent: "flex-end",
    marginTop: "0.5rem",
  },
  submitBtn: {
    background: "#7c6af7",
    border: "none",
    borderRadius: 8,
    color: "#fff",
    cursor: "pointer",
    fontFamily: "'Inter', sans-serif",
    fontSize: "0.9rem",
    fontWeight: 600,
    padding: "0.55rem 1.2rem",
    transition: "background 0.18s",
  },
  cancelBtn: {
    background: "transparent",
    border: "1px solid #2a2a36",
    borderRadius: 8,
    color: "#7b7b96",
    cursor: "pointer",
    fontFamily: "'Inter', sans-serif",
    fontSize: "0.9rem",
    padding: "0.55rem 1rem",
    transition: "border-color 0.18s",
  },
};
