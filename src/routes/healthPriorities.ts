import { Router } from "express";
import path from "path";
import fs from "fs";
import { HealthPriority } from "../types";

const router = Router({ mergeParams: true });

function loadPriorities(userId: string): HealthPriority[] | null {
  const filePath = path.join(
    __dirname,
    `../../data/health-priorities/${userId}.json`
  );
  if (!fs.existsSync(filePath)) return null;
  return JSON.parse(fs.readFileSync(filePath, "utf-8"));
}

router.get("/:userId/health-priorities", (req, res) => {
  const priorities = loadPriorities(req.params.userId);
  if (!priorities) {
    res.status(404).json({ error: "User not found" });
    return;
  }
  res.json({
    data: priorities,
    meta: {
      requestedAt: new Date().toISOString(),
      userId: req.params.userId,
    },
  });
});

export { router as healthPrioritiesRouter };
