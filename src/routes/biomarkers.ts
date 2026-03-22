import { Router } from "express";
import path from "path";
import fs from "fs";
import { BiomarkerDefinition, UserBiomarkerResult } from "../types";

const router = Router();
const definitionsPath = path.join(__dirname, "../../data/biomarkers.json");

function loadDefinitions(): BiomarkerDefinition[] {
  return JSON.parse(fs.readFileSync(definitionsPath, "utf-8"));
}

function loadUserBiomarkers(userId: string): UserBiomarkerResult[] | null {
  const filePath = path.join(
    __dirname,
    `../../data/user-biomarkers/${userId}.json`
  );
  if (!fs.existsSync(filePath)) return null;
  return JSON.parse(fs.readFileSync(filePath, "utf-8"));
}

// GET /api/biomarkers - reference definitions with ranges
router.get("/", (req, res) => {
  let definitions = loadDefinitions();
  const category = req.query.category as string | undefined;
  if (category) {
    definitions = definitions.filter((d) => d.category === category);
  }
  res.json({
    data: definitions,
    meta: { requestedAt: new Date().toISOString() },
  });
});

export { router as biomarkersRouter };

// User biomarkers are mounted under /api/users/:userId/biomarkers
// This is handled in a separate sub-router attached to the users path
import { Router as UserBiomarkerRouter } from "express";

const userBiomarkerRouter = UserBiomarkerRouter({ mergeParams: true });

userBiomarkerRouter.get("/:userId/biomarkers", (req, res) => {
  const results = loadUserBiomarkers(req.params.userId);
  if (!results) {
    res.status(404).json({ error: "User not found" });
    return;
  }
  const category = req.query.category as string | undefined;
  const filtered = category
    ? results.filter((r) => r.category === category)
    : results;
  res.json({
    data: { results: filtered },
    meta: {
      requestedAt: new Date().toISOString(),
      userId: req.params.userId,
    },
  });
});

export { userBiomarkerRouter };
