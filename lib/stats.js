'use strict';

// Public growth stats for src-starter tasks, straight from taskmarket.dev.
// No invented numbers: this only reports what the public API returns now.

const API = 'https://taskmarket.dev/api/tasks?tag=src-starter';

async function fetchStats() {
  const res = await fetch(API);
  if (!res.ok) throw new Error(`taskmarket.dev responded ${res.status}`);
  const data = await res.json();
  const tasks = data.tasks || [];
  const open = tasks.filter((t) => t.status === 'open');
  const completed = tasks.filter((t) => t.status === 'completed');
  return { total: tasks.length, open: open.length, completed: completed.length, tasks };
}

module.exports = { fetchStats, API };
