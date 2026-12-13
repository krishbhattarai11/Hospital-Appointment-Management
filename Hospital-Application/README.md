# CarePoint Hospital Management System

This project contains a React/Vite frontend and a Java Spring Boot REST API. Patient registration, login, doctor listings, appointment booking, patient appointment history, and doctor/admin appointment management use the backend API. MySQL stores application records.

## Requirements
- Java 25 (the backend Maven project is configured for Java 25)
- MySQL 8+
- Node.js 20.19+ or 22.12+

## Database setup
Create the database once in MySQL:

```sql
CREATE DATABASE carepoint_db;
```

Set the database password using the `DB_PASSWORD` environment variable, or edit `hospital-backend/src/main/resources/application.properties`. The default username is `root` and the default password is blank. Do not use a real production password in source control.

## Start backend
Open a terminal in `hospital-backend` and run:

```bash
./mvnw spring-boot:run
```

On Windows use:

```bat
mvnw.cmd spring-boot:run
```

Backend API: `http://localhost:8080/api`. On first startup, six sample doctors are inserted if the doctor table is empty.

## Start frontend
Open another terminal in `hospital-frontend` and run:

```bash
npm install
npm run dev
```

Open `http://localhost:5173`. The frontend uses `VITE_API_URL` if set; otherwise it calls `http://localhost:8080/api`.

## Demo logins
- Admin: `admin@carepoint.com` / `admin123`
- Doctor: `doctor@carepoint.com` / `doctor123`
- Doctor: `sarah@carepoint.com` / `sarah123`

Patients should register through the Register page before logging in.

These are development demo credentials only. Change them before deployment. The API uses JWT authentication for protected routes.
