# Peak Health API

Local API server providing stub health data.

## Quick Start

```bash
npm install
npm run dev
```

The server runs at **http://localhost:3000**. Visit http://localhost:3000/api for a list of all endpoints.

> **Node 20+** is required. If you use nvm: `nvm use`

## Alternative: Using the JSON Files Directly

If you prefer not to run the API server, you can copy the JSON files from the `data/` directory directly into your project and use them as mock data. The file structure is self-explanatory:

```
data/
├── users.json                    # All user profiles
├── biomarkers.json               # Biomarker definitions with reference ranges
├── user-biomarkers/user-1.json   # User's lab results (includes ranges inline)
├── body-scores/user-1.json       # Organ/system health scores
├── wearables/user-1.json         # 28 days of Whoop wearable data
├── health-priorities/user-1.json # Doctor's recommendations
├── nutrition/user-1.json         # Daily nutrition logs
├── disease-risk/user-1.json      # Lifetime disease risk estimates
└── appointments/user-1.json      # Appointment history
```

## Endpoints

### Users

| Method | Route                | Description               |
|--------|----------------------|---------------------------|
| GET    | `/api/users`         | List all users            |
| GET    | `/api/users/:userId` | Get a single user profile |

User IDs: `user-1`, `user-2`, `user-3`, `user-4`

### Biomarkers

| Method | Route                           | Query Params      | Description                                                |
|--------|---------------------------------|-------------------|------------------------------------------------------------|
| GET    | `/api/biomarkers`               | `?category=heart` | Reference list of all 53 biomarker definitions with ranges |
| GET    | `/api/users/:userId/biomarkers` | `?category=heart` | User's lab results with ranges inline                      |

Categories: `heart`, `liver`, `brain`, `kidney`, `hormones`, `metabolism`, `immunity`, `skin`, `bones`, `gut`

Each biomarker includes a `direction` field indicating how to interpret the value:
- `higher_is_better` — e.g., HDL Cholesterol, Vitamin D
- `lower_is_better` — e.g., LDL Cholesterol, Fasting Glucose
- `middle_is_optimal` — e.g., TSH, Cortisol

### Body Scores

| Method | Route                            | Description                                           |
|--------|----------------------------------|-------------------------------------------------------|
| GET    | `/api/users/:userId/body-scores` | Organ/system health scores (0–100) and biological age |

### Wearable Data

| Method | Route                                   | Query Params                               | Description                                 |
|--------|-----------------------------------------|--------------------------------------------|---------------------------------------------|
| GET    | `/api/users/:userId/wearables`          | `?startDate=2026-03-01&endDate=2026-03-07` | Daily summaries (28 days of Whoop data)     |
| GET    | `/api/users/:userId/wearables/workouts` | —                                          | All workouts extracted from daily summaries |

Each day includes: steps, resting heart rate, HRV, respiratory rate, calories, strain (0–21), recovery score (0–100), sleep session, heart rate zones, and workouts.

### Health Priorities

| Method | Route                                  | Description                                  |
|--------|----------------------------------------|----------------------------------------------|
| GET    | `/api/users/:userId/health-priorities` | Doctor's health recommendations with targets |

### Nutrition

| Method | Route                          | Query Params                               | Description          |
|--------|--------------------------------|--------------------------------------------|----------------------|
| GET    | `/api/users/:userId/nutrition` | `?startDate=2026-03-01&endDate=2026-03-07` | Daily nutrition logs |

### Disease Risk

| Method | Route                             | Description                                         |
|--------|-----------------------------------|-----------------------------------------------------|
| GET    | `/api/users/:userId/disease-risk` | Lifetime disease risk estimates with sparkline data |

### Appointments

| Method | Route                             | Description                    |
|--------|-----------------------------------|--------------------------------|
| GET    | `/api/users/:userId/appointments` | Past and upcoming appointments |

## Response Format

All responses follow a consistent envelope:

```json
{
  "data": { ... },
  "meta": {
    "requestedAt": "2026-03-22T10:00:00Z",
    "userId": "user-1"
  }
}
```

## Tech Stack

- Node.js + Express + TypeScript
- Static JSON data files (no database)
- CORS enabled for local development
