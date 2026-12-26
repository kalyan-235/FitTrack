# FitTrack — Workout Logger & Calorie Analytics Dashboard

## Features
- JWT registration/login, protected APIs, bcrypt password hashing.
- Workout logging (type, duration, estimated calories, date).
- Meal/macronutrient logging (calories, protein, carbs, fat).
- Weight history and personal goals.
- Daily summary and weekly MongoDB aggregation analytics.
- Recharts dashboard with mint/coral light gradient authentication design.

## Run (Windows PowerShell)
Terminal 1:
```powershell
cd FitTrack/backend
copy .env.example .env
npm install
```
Edit `.env` with MongoDB URI and a long random JWT secret, then:
```powershell
npm run dev
```
Terminal 2:
```powershell
cd FitTrack/frontend
npm install
npm run dev
```
Open http://localhost:5173. API health: http://localhost:5000/api/health

## Notes
Nutrition and calorie numbers are manually entered estimates, not device measurements or medical guidance. Add food database integration, pagination, time-zone-aware reports, export and deployment hardening before production.
