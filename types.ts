export type ContentType = "TEXT" | "IMAGE" | "AUDIO" | "VIDEO";

export type Verdict = "AI_GENERATED" | "HUMAN";

export interface DetectionResult {
  result: Verdict;
  confidence: number;
  model_detected: string;
  certificate_id: string;
  timestamp: number;
}

export interface Scan {
  id: string;
  type: ContentType;
  result: Verdict;
  confidence: number;
  model_detected: string;
  certificate_id: string;
  timestamp: number;
  preview?: string;
}

export interface Certificate {
  certificate_id: string;
  verdict: Verdict;
  confidence: number;
  model_detected: string;
  content_type: ContentType;
  timestamp: number;
  issued_by: string;
}
