-- The reports database, which src/lib/reports.js reads.
CREATE TABLE authors (
  id serial PRIMARY KEY,
  name text NOT NULL,
  retired_at timestamptz
);

CREATE TABLE posts (
  id serial PRIMARY KEY,
  title text NOT NULL,
  author_id int REFERENCES authors (id)
);

CREATE TABLE signups (
  id serial PRIMARY KEY,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX signups_created_at ON signups (created_at);

CREATE TABLE post_views (
  post_id int PRIMARY KEY,
  views int NOT NULL DEFAULT 0
);

CREATE TABLE reports (
  id serial PRIMARY KEY,
  body text NOT NULL
);
