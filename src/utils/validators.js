/**
 * Taskify – client-side validators
 * Each validator returns { valid: boolean, errors: Record<string, string> }
 */

const STATUSES = ["pending", "in-progress", "completed"];
const PRIORITIES = ["low", "medium", "high"];

/**
 * Validate task form fields before sending to Supabase.
 * @param {{ title, description, status, priority, due_date }} fields
 */
export function validateTask(fields = {}) {
  const errors = {};

  // Title – required, 1–255 chars
  const title = (fields.title ?? "").trim();
  if (!title) {
    errors.title = "Title is required.";
  } else if (title.length > 255) {
    errors.title = "Title must be 255 characters or fewer.";
  }

  // Status – must be one of the allowed values
  if (!STATUSES.includes(fields.status)) {
    errors.status = `Status must be one of: ${STATUSES.join(", ")}.`;
  }

  // Priority – must be one of the allowed values
  if (!PRIORITIES.includes(fields.priority)) {
    errors.priority = `Priority must be one of: ${PRIORITIES.join(", ")}.`;
  }

  // Due date – optional, but if provided must be a valid date
  if (fields.due_date) {
    const d = new Date(fields.due_date);
    if (isNaN(d.getTime())) {
      errors.due_date = "Due date must be a valid date.";
    }
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

/**
 * Strip unknown keys so only DB columns reach Supabase.
 */
export function sanitizeTask(fields = {}) {
  return {
    title: (fields.title ?? "").trim(),
    description: (fields.description ?? "").trim() || null,
    status: fields.status || "pending",
    priority: fields.priority || "medium",
    due_date: fields.due_date || null,
  };
}
