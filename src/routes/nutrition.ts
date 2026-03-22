import { Router } from "express";
import path from "path";
import fs from "fs";
import { NutritionDay } from "../types";

const router = Router({ mergeParams: true });

function loadNutrition(userId: string): NutritionDay[] | null {
  const filePath = path.join(
    __dirname,
    `../../data/nutrition/${userId}.json`
  );
  if (!fs.existsSync(filePath)) return null;
  return JSON.parse(fs.readFileSync(filePath, "utf-8"));
}

router.get("/:userId/nutrition", (req, res) => {
  const data = loadNutrition(req.params.userId);
  if (!data) {
    res.status(404).json({ error: "User not found" });
    return;
  }

  const startDate = req.query.startDate as string | undefined;
  const endDate = req.query.endDate as string | undefined;

  let days = data;
  if (startDate) days = days.filter((d) => d.date >= startDate);
  if (endDate) days = days.filter((d) => d.date <= endDate);

  res.json({
    data: { days },
    meta: {
      requestedAt: new Date().toISOString(),
      userId: req.params.userId,
    },
  });
});

export { router as nutritionRouter };
