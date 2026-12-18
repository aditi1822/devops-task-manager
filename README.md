# DevOps Task Manager – AWS EC2 Deployment

A three-tier task management application deployed on AWS EC2 using Docker and Docker Compose.

## Architecture

- Frontend: HTML, CSS, JavaScript and Nginx
- Backend: Node.js and Express REST API
- Database: MySQL 8.0
- Containerization: Docker
- Orchestration: Docker Compose
- Cloud Platform: AWS EC2 (Ubuntu)

Nginx serves the frontend and reverse-proxies API requests to the backend. The backend communicates with MySQL through an internal Docker network.

## Features

- View all tasks
- Add new tasks
- Delete existing tasks
- Backend and database health check
- Persistent MySQL storage using Docker volumes

## Project Structure

    devops-task-manager/
    ├── frontend/
    ├── backend/
    ├── database/
    │   └── init.sql
    ├── docker-compose.yml
    └── README.md

## Live Application

http://13.211.155.19

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /health | Check backend and database health |
| GET | /api/tasks | Retrieve all tasks |
| POST | /api/tasks | Add a new task |
| DELETE | /api/tasks/:id | Delete a task |

## AWS EC2 Deployment

1. Launch an Ubuntu EC2 instance.
2. Configure SSH (port 22) and HTTP (port 80) security group rules.
3. Install Docker, Docker Compose and Git.
4. Clone the GitHub repository.
5. Configure Docker Compose for EC2.
6. Build and start the application:

   sudo docker compose up -d --build

7. Check containers:

   sudo docker compose ps

8. Check application health:

   curl http://localhost/health

Expected health response:

    {"status":"ok","database":"connected"}

## Data Persistence

MySQL data is stored in a Docker named volume called mysql_data. Task records remain available after container restarts.

## Verification

- All three Docker containers running.
- MySQL health check passed.
- Backend health endpoint verified.
- Application accessible through the EC2 public IP.
- Task creation and deletion tested.
- Data persistence verified after container restart.

## Security Notes

- Frontend is exposed through HTTP port 80.
- Backend port 3000 and MySQL port 3306 are not publicly exposed.
- SSH access is restricted through the EC2 security group.
- Example database credentials are used for this learning project. Use secure secrets and HTTPS before production deployment.

## Author

Aditi Barhate
