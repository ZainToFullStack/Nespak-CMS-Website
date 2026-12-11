# NESPAK Web Application

A full-stack web application featuring a React and Vite frontend and a Node.js and Express backend. The backend connects to MongoDB and provides APIs for contact forms, career applications, admin access, jobs, and site content.

## Project Structure

text
frontend/   React, TypeScript, and Vite application
backend/    Express API, MongoDB models, and file uploads

## Requirements

- Node.js and npm
- MongoDB, running locally or through a hosted connection string

## Run Locally

### Backend

Open a terminal in the project folder and run:

```powershell
cd backend
npm install
Copy-Item .env.example .env
```

Add your local settings to `backend/.env`. Configure `MONGODB_URI` and any other settings required by the features you use. Keep passwords, API keys, and other secrets private.

Start the backend:

```powershell
npm run dev
```

The API defaults to `http://localhost:4000`. Its health endpoint is `http://localhost:4000/health`.

### Frontend

Open a second terminal in the project folder and run:

```powershell
cd frontend
npm install
Copy-Item .env.example .env.local
```

Set `VITE_API_URL` in `frontend/.env.local` if your backend API uses a different address. The default is `http://localhost:4000/api`.

Start the frontend:

```powershell
npm run dev
```

The frontend runs at `http://localhost:3000`.

## Useful Commands

### Frontend

- `npm run dev` — start the development server
- `npm run build` — create a production build
- `npm run preview` — preview the production build
- `npm run lint` — run the TypeScript check

### Backend

- `npm run dev` — start the backend with automatic restarts
- `npm start` — start the backend
- `npm run seed:content` — seed site content

## Security Notes

- Never commit `.env` files, passwords, API keys, database credentials, or JWT secrets.
- Keep `.env.example` limited to placeholder values; never put real credentials in it.
- Do not commit uploaded CVs or other private applicant files.
- Keep server secrets in the backend environment. Frontend variables may be visible in browser code.
- Use a strong, unique `JWT_SECRET` in production.
- Restrict access to admin accounts and use strong passwords.
- Use HTTPS when deploying the application.
- Keep dependencies updated and review security alerts.
- If a secret is accidentally pushed to GitHub, rotate it immediately. Deleting it in a later commit does not remove it from Git history.
