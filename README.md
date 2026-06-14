# Taskify

A full-stack task management app built with **React + Vite** on the front-end and **Supabase** (PostgreSQL) as the back-end and database.

---

## Features

- **Create** tasks with title, description, status, priority, and due date
- **Read** — live task list fetched from Supabase
- **Update** — inline edit form per task
- **Delete** — with confirmation prompt
- **Filter** tasks by status (All / Pending / In progress / Completed)
- **Progress bar** tracking completion percentage
- Client-side **validation** with field-level error messages

---

## Project structure

```
taskify/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── TaskForm.jsx      ← Create / edit form
│   │   ├── TaskItem.jsx      ← Single task card
│   │   └── TaskList.jsx      ← Filtered list + tabs
│   ├── pages/
│   │   └── Home.jsx          ← Data orchestration + layout
│   ├── services/
│   │   └── supabaseClient.js ← Supabase client + CRUD helpers
│   ├── utils/
│   │   └── validators.js     ← validateTask / sanitizeTask
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── database_schema.sql       ← Run this in Supabase SQL Editor
├── .env                      ← Add your Supabase credentials here
├── package.json
└── README.md
```

---

## 1 — Set up Supabase

1. Go to [supabase.com](https://supabase.com) and create a new project.
2. Open **SQL Editor** in the Supabase Dashboard.
3. Paste and run the contents of **`database_schema.sql`** to create the `tasks` table, trigger, RLS policy, and seed data.

---

## 2 — Configure environment variables

Copy `.env` and fill in your credentials (found in **Project Settings → API**):

```bash
cp .env .env.local   # optional — Vite loads .env automatically
```

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

---

## 3 — Install & run

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

---

## 4 — Build for production

```bash
npm run build
npm run preview   # local preview of the production build
```

---

## Database schema — quick reference

| Column        | Type          | Notes                                    |
| ------------- | ------------- | ---------------------------------------- |
| `id`          | UUID (PK)     | Auto-generated                           |
| `title`       | TEXT NOT NULL | 1–255 characters                         |
| `description` | TEXT          | Optional                                 |
| `status`      | TEXT          | `pending` / `in-progress` / `completed`  |
| `priority`    | TEXT          | `low` / `medium` / `high`                |
| `due_date`    | DATE          | Optional                                 |
| `created_at`  | TIMESTAMPTZ   | Auto-set on insert                       |
| `updated_at`  | TIMESTAMPTZ   | Auto-updated via trigger on every update |

---

## Adding authentication (next steps)

The current RLS policy allows public access. To lock tasks to individual users:

1. Enable **Supabase Auth** and add a `user_id UUID REFERENCES auth.users` column.
2. Replace the open RLS policy with: `USING (auth.uid() = user_id)`.
3. Pass `user_id: supabase.auth.getUser().id` when creating tasks.
