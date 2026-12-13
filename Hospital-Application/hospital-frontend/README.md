# CarePoint Hospital Frontend

React + Vite frontend connected to the Spring Boot backend.

## Run
1. Install Node.js 20.19+ or 22.12+.
2. From this folder run `npm install`.
3. Copy `.env.example` to `.env` if you need a different API URL.
4. Run `npm run dev` and open the URL printed by Vite (normally http://localhost:5173).

The frontend sends requests to `http://localhost:8080/api` by default. Login JWT tokens are stored in localStorage and sent with protected API requests.
