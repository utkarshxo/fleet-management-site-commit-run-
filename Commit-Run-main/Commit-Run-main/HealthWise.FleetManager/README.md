# HealthWise Fleet Manager

This repo now includes:

- `HealthWise.FleetManager/` - ASP.NET Core Web API backend
- `frontend/` - React (Vite + TypeScript + Bootstrap) frontend

Frontend uses a feature-based structure under `frontend/src/features/` with modules for `dashboard`, `bookings`, `my-trip`, `vehicles`, `maintenance`, and `admine`.

## Quick start

1. Start the API in one terminal:

```powershell
Set-Location "C:\Dev\Commit-Run\HealthWise.FleetManager\HealthWise.FleetManager"
dotnet run
```

2. Start the React app in a second terminal:

```powershell
Set-Location "C:\Dev\Commit-Run\HealthWise.FleetManager\frontend"
Copy-Item .env.example .env -ErrorAction SilentlyContinue
npm install
npm run dev
```

3. Open `http://localhost:5173`.

If your API runs on a different port, update `frontend/.env` and set:

```env
VITE_API_BASE_URL=http://localhost:5000
```

