# Shopping Mall Management System: Floor Management Service

Full-stack app to manage mall floor information.

**Tech:** Java 21, Spring Boot, Spring Security (JWT), Spring Data JPA, PostgreSQL, React, Vite

## Features
- Admin login with JWT-protected REST APIs
- Add, view, edit and delete floors, with server-side validation
- Search, status filter and live summary counts

## Run locally
Requirements: Java 21, Node.js 22.12+, PostgreSQL.

1. Create the database: `CREATE DATABASE mall_management;`
2. In `backend`, copy `application-local.properties.example` to `application-local.properties` and set both passwords.
3. Backend (port 8080): `cd backend` then `.\mvnw.cmd spring-boot:run` (macOS/Linux: `./mvnw spring-boot:run`)
4. Frontend: `cd frontend`, `npm install`, `npm run dev`, then open http://localhost:5173

Login username is `admin`; the password is your `ADMIN_PASSWORD`.

## API
| Method | Path | Purpose |
|---|---|---|
| POST | /auth/login | Get a token |
| GET | /floors, /floors/{id} | View floors |
| POST | /floors | Add a floor |
| PUT | /floors/{id} | Update a floor |
| DELETE | /floors/{id} | Delete a floor |

All `/floors` requests need `Authorization: Bearer <token>`.
