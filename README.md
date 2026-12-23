# BinBridge – Smart Waste Management System

Premium MERN capstone starter. Includes React/Vite frontend, Express/Mongoose backend, JWT authentication, citizen/admin roles, waste-report CRUD, responsive UI, and a Postman collection.

## Setup
1. Extract ZIP and open `BinBridge` in VS Code.
2. Start local MongoDB Community Server.
3. Backend terminal:
   ```powershell
   cd server
   npm install
   Copy-Item .env.example .env
   ```
   Edit `.env` with your local MongoDB URI and a private JWT secret, then run `npm run dev`.
4. Frontend terminal:
   ```powershell
   cd client
   npm install
   Copy-Item .env.example .env
   npm run dev
   ```
5. Open the Vite URL, normally http://localhost:5173.

## Create an admin
Public registration creates citizens only. Register a user, then in MongoDB Compass open `binbridge.users` and change that user's `role` from `citizen` to `admin`. Log out and log in again.

## API
Base URL: `http://localhost:5000/api`
- `GET /health`
- `POST /auth/register` `{ "name":"Test Citizen", "email":"citizen@example.com", "password":"Password123" }`
- `POST /auth/login` `{ "email":"citizen@example.com", "password":"Password123" }`
- `GET /auth/me` (Bearer token)
- `POST /reports` (Bearer token; area, landmark, description, wasteType)
- `GET /reports/my` (citizen)
- `GET /reports` (admin; optional `?status=Reported`)
- `PATCH /reports/:id` (citizen edits own Reported report; admin updates status)
- `DELETE /reports/:id` (citizen deletes own Reported report; admin deletes any)

Waste types: Household, Plastic, Construction, Other.
Statuses: Reported, In Progress, Collected.
Location is text only; no GPS or image upload.

Import `postman/BinBridge.postman_collection.json` into Postman for starter requests.
