import { Router } from "express";
import path from "path";
import fs from "fs";
import { UserWearableData } from "../types";

const router = Router({ mergeParams: true });

function loadWearables(userId: string): UserWearableData | null {
  const filePath = path.join(
    __dirname,
    `../../data/wearables/${userId}.json`
  );
  if (!fs.existsSync(filePath)) return null;
  return JSON.parse(fs.readFileSync(filePath, "utf-8"));
}

router.get("/:userId/wearables", (req, res) => {
  const data = loadWearables(req.params.userId);
  if (!data) {
    res.status(404).json({ error: "User not found" });
    return;
  }

  const startDate = req.query.startDate as string | undefined;
  const endDate = req.query.endDate as string | undefined;

  let days = data.days;
  if (startDate) {
    days = days.filter((d) => d.date >= startDate);
  }
  if (endDate) {
    days = days.filter((d) => d.date <= endDate);
  }

  res.json({
    data: { source: data.source, days },
    meta: {
      requestedAt: new Date().toISOString(),
      userId: req.params.userId,
    },
  });
});

// Redundant workout-only endpoint (distractor)
router.get("/:userId/wearables/workouts", (req, res) => {
  const data = loadWearables(req.params.userId);
  if (!data) {
    res.status(404).json({ error: "User not found" });
    return;
  }

  const workouts = data.days.flatMap((d) =>
    d.workouts.map((w) => ({ ...w, date: d.date }))
  );

  res.json({
    data: { workouts },
    meta: {
      requestedAt: new Date().toISOString(),
      userId: req.params.userId,
    },
  });
});

export { router as wearablesRouter };
