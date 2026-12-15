# PashuCare Quantum

A full-stack livestock healthcare demo with:

- Next.js, React, TypeScript and Tailwind CSS frontend
- FastAPI, SQLAlchemy and SQLite backend
- Role-based farmer, veterinarian and administrator dashboards
- Animal management, health-risk assessment, vaccination tracking and notifications
- Quantum-inspired (classical) veterinary scheduling prototype

## Run locally

### 1. Backend

```powershell
cd backend
py -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
cd ..
```

API documentation: `http://localhost:8000/docs`

### 2. Frontend

```powershell
cd ..
npm install --prefix frontend
npm install
npm run dev
```

`npm run dev` starts both the backend and frontend. Keep that terminal running while using the app.

Open `http://localhost:3000`.

## Demo accounts

| Role | Email | Password |
|---|---|---|
| Farmer | farmer@demo.com | Demo@123 |
| Veterinarian | vet@demo.com | Demo@123 |
| Administrator | admin@demo.com | Demo@123 |

The backend seeds demo records automatically. `pashucare.db` is created inside `backend/`.

## Important prototype notice

The health-risk assessment uses transparent demonstration rules, not a trained or scientifically validated model. Scheduling is quantum-inspired and runs with classical algorithms. Neither should be presented as a confirmed diagnosis or actual quantum execution.