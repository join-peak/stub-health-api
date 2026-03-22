export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  dateOfBirth: string;
  sex: "male" | "female";
  avatarUrl: string;
  createdAt: string;
}

export type BiomarkerCategory =
  | "heart"
  | "liver"
  | "brain"
  | "kidney"
  | "hormones"
  | "metabolism"
  | "immunity"
  | "skin"
  | "bones"
  | "gut";

export type RangeDirection =
  | "lower_is_better"
  | "higher_is_better"
  | "middle_is_optimal";

export interface BiomarkerRange {
  optimal: { min: number; max: number };
  good: { min: number; max: number };
  improve: { min: number; max: number };
}

export interface BiomarkerDefinition {
  id: string;
  name: string;
  category: BiomarkerCategory;
  unit: string;
  direction: RangeDirection;
  ranges: BiomarkerRange;
  description: string;
}

export interface UserBiomarkerResult {
  biomarkerId: string;
  name: string;
  category: BiomarkerCategory;
  value: number;
  unit: string;
  status: "optimal" | "good" | "improve";
  direction: RangeDirection;
  ranges: BiomarkerRange;
  testedAt: string;
}

export interface BodyScore {
  category: BiomarkerCategory;
  label: string;
  score: number;
  previousScore: number;
  updatedAt: string;
}

export interface UserBodyScores {
  userId: string;
  biologicalAge: number;
  chronologicalAge: number;
  scores: BodyScore[];
}

export interface SleepSession {
  startTime: string;
  endTime: string;
  totalMinutes: number;
  remMinutes: number;
  deepMinutes: number;
  lightMinutes: number;
  awakeMinutes: number;
  sleepScore: number;
}

export interface HeartRateZone {
  zone: number;
  label: string;
  minutes: number;
}

export interface Workout {
  id: string;
  activityType: string;
  startTime: string;
  endTime: string;
  durationMinutes: number;
  caloriesBurned: number;
  avgHeartRate: number;
  maxHeartRate: number;
  strain: number;
}

export interface WearableDaySummary {
  date: string;
  steps: number;
  restingHeartRate: number;
  hrvMs: number;
  respiratoryRate: number;
  caloriesBurned: number;
  strain: number;
  recoveryScore: number;
  sleep: SleepSession | null;
  heartRateZones: HeartRateZone[];
  workouts: Workout[];
}

export interface UserWearableData {
  userId: string;
  source: "whoop";
  days: WearableDaySummary[];
}

export interface HealthPriority {
  id: string;
  category: "sleep" | "activity" | "nutrition" | "stress" | "biomarker";
  title: string;
  recommendation: string;
  targetMetric?: string;
  targetValue?: number;
  currentValue?: number;
  unit?: string;
  priority: "high" | "medium" | "low";
  createdAt: string;
}

export interface NutritionDay {
  date: string;
  calories: number;
  protein: number;
  fiber: number;
  plantVariety: number;
  fermentedServings: number;
  micronutrientScore: number;
  glycemicSpikes: number;
  ultraprocessedPercent: number;
  saturatedFat: number;
  addedSugar: number;
  alcohol: number;
  meals: { name: string; time: string }[];
}

export interface DiseaseRisk {
  disease: string;
  relativeRisk: string;
  trend: "improving" | "stable" | "worsening";
  sparklineData: number[];
}

export interface Appointment {
  id: string;
  type: "blood_draw" | "consultation" | "follow_up";
  providerName: string;
  scheduledAt: string;
  location: string;
  status: "upcoming" | "completed" | "cancelled";
  notes?: string;
}
