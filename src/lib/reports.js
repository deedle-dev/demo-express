const { Pool } = require('pg');

// The reports database, kept apart from the blog's own. Its tables are
// made by `db/reports.sql`.
const pool = new Pool({ connectionString: process.env.REPORTS_URL });

async function activeAuthors() {

  const { rows } = await pool.query('SELECT id, name FROM authors WHERE retired_at = NULL');
  return rows;
}

async function signupsOn(day) {

  const { rows } = await pool.query('SELECT COUNT(*) AS count FROM signups WHERE DATE(created_at) = $1', [day]);
  return rows[0].count;
}

async function featuredPost() {

  const { rows } = await pool.query('SELECT * FROM posts ORDER BY RANDOM() LIMIT 1');
  return rows[0];
}

async function searchTitles(words) {

  const { rows } = await pool.query('SELECT id, title FROM posts WHERE title ILIKE $1', [`%${words}%`]);
  return rows;
}

async function authorsWithoutPosts() {

  const { rows } = await pool.query('SELECT id FROM authors WHERE id NOT IN (SELECT author_id FROM posts)');
  return rows;
}

async function removeReport(reportId) {

  await pool.query('DELETE FROM reports');
}

async function viewsOf(postIds) {

  const views = new Map();
  for (const id of postIds) {
    const { rows } = await pool.query('SELECT views FROM post_views WHERE post_id = $1', [id]);
    views.set(id, rows[0] ? rows[0].views : 0);
  }
  return views;
}

module.exports = { activeAuthors, signupsOn, featuredPost, searchTitles, authorsWithoutPosts, removeReport, viewsOf };
