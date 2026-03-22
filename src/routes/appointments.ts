import { Router } from "express";
import path from "path";
import fs from "fs";
import { Appointment } from "../types";

const router = Router({ mergeParams: true });

function loadAppointments(userId: string): Appointment[] | null {
  const filePath = path.join(
    __dirname,
    `../../data/appointments/${userId}.json`
  );
  if (!fs.existsSync(filePath)) return null;
  return JSON.parse(fs.readFileSync(filePath, "utf-8"));
}

router.get("/:userId/appointments", (req, res) => {
  const appointments = loadAppointments(req.params.userId);
  if (!appointments) {
    res.status(404).json({ error: "User not found" });
    return;
  }
  res.json({
    data: appointments,
    meta: {
      requestedAt: new Date().toISOString(),
      userId: req.params.userId,
    },
  });
});

export { router as appointmentsRouter };
