import { Router } from "express";
import path from "path";
import fs from "fs";
import { UserBodyScores } from "../types";

const router = Router({ mergeParams: true });

function loadBodyScores(userId: string): UserBodyScores | null {
  const filePath = path.join(
    __dirname,
    `../../data/body-scores/${userId}.json`
  );
  if (!fs.existsSync(filePath)) return null;
  return JSON.parse(fs.readFileSync(filePath, "utf-8"));
}

router.get("/:userId/body-scores", (req, res) => {
  const scores = loadBodyScores(req.params.userId);
  if (!scores) {
    res.status(404).json({ error: "User not found" });
    return;
  }
  res.json({
    data: scores,
    meta: {
      requestedAt: new Date().toISOString(),
      userId: req.params.userId,
    },
  });
});

export { router as bodyScoresRouter };
