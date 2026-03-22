import express from "express";
import cors from "cors";
import { usersRouter } from "./routes/users";
import { biomarkersRouter, userBiomarkerRouter } from "./routes/biomarkers";
import { bodyScoresRouter } from "./routes/bodyScores";
import { wearablesRouter } from "./routes/wearables";
import { healthPrioritiesRouter } from "./routes/healthPriorities";
import { nutritionRouter } from "./routes/nutrition";
import { diseaseRiskRouter } from "./routes/diseaseRisk";
import { appointmentsRouter } from "./routes/appointments";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use("/api/users", usersRouter);
app.use("/api/biomarkers", biomarkersRouter);
app.use("/api/users", userBiomarkerRouter);
app.use("/api/users", bodyScoresRouter);
app.use("/api/users", wearablesRouter);
app.use("/api/users", healthPrioritiesRouter);
app.use("/api/users", nutritionRouter);
app.use("/api/users", diseaseRiskRouter);
app.use("/api/users", appointmentsRouter);

app.get("/api", (_req, res) => {
  res.json({
    message: "Peak Health API",
    endpoints: [
      "GET /api/users",
      "GET /api/users/:userId",
      "GET /api/users/:userId/biomarkers",
      "GET /api/users/:userId/biomarkers?category=heart",
      "GET /api/biomarkers",
      "GET /api/biomarkers?category=heart",
      "GET /api/users/:userId/body-scores",
      "GET /api/users/:userId/wearables",
      "GET /api/users/:userId/wearables?startDate=2026-03-01&endDate=2026-03-07",
      "GET /api/users/:userId/wearables/workouts",
      "GET /api/users/:userId/health-priorities",
      "GET /api/users/:userId/nutrition",
      "GET /api/users/:userId/disease-risk",
      "GET /api/users/:userId/appointments",
    ],
  });
});

app.listen(PORT, () => {
  console.log(`Peak Health API running at http://localhost:${PORT}`);
  console.log(`Try: http://localhost:${PORT}/api`);
});
