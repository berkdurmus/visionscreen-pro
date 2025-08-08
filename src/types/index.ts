// Core type definitions for the Eye Screening application

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  image?: string;
  dateOfBirth?: Date;
  phone?: string;
}

export enum UserRole {
  PATIENT = "PATIENT",
  CLINIC_STAFF = "CLINIC_STAFF",
  ADMIN = "ADMIN",
}

export interface Patient extends User {
  medicalHistory?: MedicalHistory;
  emergencyContact?: string;
  insurance?: Insurance;
}

export interface MedicalHistory {
  conditions: string[];
  medications: string[];
  allergies: string[];
  previousEyeConditions: string[];
  lastEyeExam?: Date;
}

export interface Insurance {
  provider: string;
  policyNumber: string;
  groupNumber?: string;
}

export interface Clinic {
  id: string;
  name: string;
  address: string;
  phone: string;
  email: string;
  website?: string;
}

export enum TestType {
  VISUAL_ACUITY = "VISUAL_ACUITY",
  CONTRAST_SENSITIVITY = "CONTRAST_SENSITIVITY",
  COLOR_BLINDNESS = "COLOR_BLINDNESS",
  AMSLER_GRID = "AMSLER_GRID",
  NEAR_VISION = "NEAR_VISION",
  FAR_VISION = "FAR_VISION",
  COMPREHENSIVE = "COMPREHENSIVE",
}

export interface VisionTest {
  id: string;
  patientId: string;
  testType: TestType;
  results: TestResults;
  deviceInfo?: DeviceInfo;
  startedAt: Date;
  completedAt?: Date;
}

export interface TestResults {
  [key: string]: any;
  score?: number;
  details?: any;
}

export interface DeviceInfo {
  userAgent: string;
  screenResolution: string;
  deviceType: "mobile" | "tablet" | "desktop";
  browser: string;
}

export interface EyeMovement {
  timestamp: Date;
  leftEye: { x: number; y: number };
  rightEye: { x: number; y: number };
  gazeDirection?: string;
}

export interface PupilResponse {
  timestamp: Date;
  leftPupilSize: number;
  rightPupilSize: number;
  lightLevel: number;
}

export enum TriageLevel {
  URGENT = "URGENT",
  HIGH = "HIGH",
  MEDIUM = "MEDIUM",
  LOW = "LOW",
  ROUTINE = "ROUTINE",
}

export enum ReportStatus {
  PENDING = "PENDING",
  REVIEWED = "REVIEWED",
  ARCHIVED = "ARCHIVED",
}

export interface Report {
  id: string;
  testId: string;
  patientId: string;
  clinicId?: string;
  triageLevel: TriageLevel;
  findings: Finding[];
  recommendations: string[];
  pdfUrl?: string;
  status: ReportStatus;
  createdAt: Date;
  reviewedAt?: Date;
  reviewedBy?: string;
  reviewNotes?: string;
}

export interface Finding {
  category: string;
  severity: "normal" | "mild" | "moderate" | "severe";
  description: string;
  values?: any;
}

export interface Appointment {
  id: string;
  patientId: string;
  clinicId: string;
  scheduledFor: Date;
  reason: string;
  notes?: string;
  status: AppointmentStatus;
}

export enum AppointmentStatus {
  SCHEDULED = "SCHEDULED",
  CONFIRMED = "CONFIRMED",
  CANCELLED = "CANCELLED",
  COMPLETED = "COMPLETED",
}

// Vision Test Specific Types
export interface VisualAcuityResult {
  rightEye: {
    distance: number;
    score: string; // e.g., "20/20"
  };
  leftEye: {
    distance: number;
    score: string;
  };
  bothEyes: {
    distance: number;
    score: string;
  };
}

export interface ContrastSensitivityResult {
  frequencies: number[];
  rightEye: number[];
  leftEye: number[];
}

export interface ColorBlindnessResult {
  testType: "ishihara" | "anomaloscope";
  normal: boolean;
  deficiencyType?: "protanopia" | "deuteranopia" | "tritanopia" | "total";
  severity?: "mild" | "moderate" | "severe";
  plates: PlateResult[];
}

export interface PlateResult {
  plateNumber: number;
  correctAnswer: string;
  userAnswer: string;
  isCorrect: boolean;
}

export interface AmslerGridResult {
  rightEye: {
    distortion: boolean;
    blurring: boolean;
    darkSpots: boolean;
    missingAreas: boolean;
    notes?: string;
  };
  leftEye: {
    distortion: boolean;
    blurring: boolean;
    darkSpots: boolean;
    missingAreas: boolean;
    notes?: string;
  };
}
