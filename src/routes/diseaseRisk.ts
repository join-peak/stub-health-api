import { Router } from "express";
import path from "path";
import fs from "fs";
import { DiseaseRisk } from "../types";

const router = Router({ mergeParams: true });

function loadDiseaseRisk(userId: string): DiseaseRisk[] | null {
  const filePath = path.join(
    __dirname,
    `../../data/disease-risk/${userId}.json`
  );
  if (!fs.existsSync(filePath)) return null;
  return JSON.parse(fs.readFileSync(filePath, "utf-8"));
}

router.get("/:userId/disease-risk", (req, res) => {
  const risks = loadDiseaseRisk(req.params.userId);
  if (!risks) {
    res.status(404).json({ error: "User not found" });
    return;
  }
  res.json({
    data: risks,
    meta: {
      requestedAt: new Date().toISOString(),
      userId: req.params.userId,
    },
  });
});

export { router as diseaseRiskRouter };
