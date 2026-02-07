-- Initial seed data
-- This file is mounted to /docker-entrypoint-initdb.d/seed.sql
-- It will be executed when the container starts for the first time.

CREATE TABLE IF NOT EXISTS _init_check (
  id SERIAL PRIMARY KEY,
  initialized_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
