# DevOps Task Manager — Capstone starter application

A small three-tier application for the Docker, AWS EC2 and Docker Compose capstone.

## Architecture

- **Frontend:** HTML, CSS and JavaScript
- **Backend:** Node.js + Express REST API
- **Database:** MySQL

The frontend calls the backend API. The backend reads and writes tasks in MySQL.

## Features

- Check backend/database health (`GET /health`)
- List tasks (`GET /api/tasks`)
- Add a task (`POST /api/tasks`)
- Delete a task (`DELETE /api/tasks/:id`)

## Environment variables for the backend

| Variable | Default |
|---|---|
| PORT | 3000 |
| DB_HOST | 127.0.0.1 |
| DB_PORT | 3306 |
| DB_USER | appuser |
| DB_PASSWORD | apppassword |
| DB_NAME | taskmanager |

These defaults are for local learning only. Before deploying to a public cloud environment, replace the example database password with a strong secret and do not commit secrets to GitHub.

## Important

This ZIP contains the application source code and SQL schema. Dockerfiles, Docker Compose configuration, AWS setup and deployment steps will be added and tested in the next project phases.
