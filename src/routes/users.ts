import { Router } from "express";
import path from "path";
import fs from "fs";
import { User } from "../types";

const router = Router();
const dataPath = path.join(__dirname, "../../data/users.json");

function loadUsers(): User[] {
  return JSON.parse(fs.readFileSync(dataPath, "utf-8"));
}

router.get("/", (_req, res) => {
  const users = loadUsers();
  res.json({
    data: users,
    meta: { requestedAt: new Date().toISOString() },
  });
});

router.get("/:userId", (req, res) => {
  const users = loadUsers();
  const user = users.find((u) => u.id === req.params.userId);
  if (!user) {
    res.status(404).json({ error: "User not found" });
    return;
  }
  res.json({
    data: user,
    meta: { requestedAt: new Date().toISOString(), userId: user.id },
  });
});

export { router as usersRouter };
