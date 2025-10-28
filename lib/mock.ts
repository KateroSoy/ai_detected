import { ContentType, DetectionResult, Certificate } from "@/types";

function hashInput(input: string | ArrayBuffer): number {
  let hash = 2166136261;
  const data = typeof input === "string" ? input : new Uint8Array(input);

  if (typeof data === "string") {
    for (let i = 0; i < data.length; i++) {
      hash ^= data.charCodeAt(i);
      hash += (hash << 1) + (hash << 4) + (hash << 7) + (hash << 8) + (hash << 24);
    }
  } else {
    for (let i = 0; i < Math.min(data.length, 1000); i++) {
      hash ^= data[i];
      hash += (hash << 1) + (hash << 4) + (hash << 7) + (hash << 8) + (hash << 24);
    }
  }

  return hash >>> 0;
}

function generateCertId(hash: number): string {
  const hex = hash.toString(16).padStart(8, "0");
  return `aicag_${hex.slice(0, 12)}`;
}

const AI_MODELS = [
  "GPT-4o-mini",
  "Claude 3.5 Sonnet",
  "Llama 3.1 405B",
  "Gemini 1.5 Pro",
  "Suno v4",
  "DALL-E 3",
  "Midjourney v6",
  "Stable Diffusion XL",
];

export async function mockDetect(params: {
  type: ContentType;
  text?: string;
  imageBytes?: ArrayBuffer;
}): Promise<DetectionResult> {
  await new Promise(resolve => setTimeout(resolve, 1200 + Math.random() * 800));

  const input = params.text || params.imageBytes || "";
  const hash = hashInput(input);

  const isAI = hash % 100 < 65;
  const confidence = isAI
    ? 0.75 + (hash % 23) / 100
    : 0.63 + (hash % 35) / 100;

  const modelIndex = hash % AI_MODELS.length;
  const model = AI_MODELS[modelIndex];

  return {
    result: isAI ? "AI_GENERATED" : "HUMAN",
    confidence: Math.min(confidence, 0.98),
    model_detected: isAI ? model : "N/A",
    certificate_id: generateCertId(hash),
    timestamp: Date.now(),
  };
}

export function buildCertificate(
  result: DetectionResult,
  type: ContentType
): Certificate {
  return {
    certificate_id: result.certificate_id,
    verdict: result.result,
    confidence: result.confidence,
    model_detected: result.model_detected,
    content_type: type,
    timestamp: result.timestamp,
    issued_by: "AICAG Demo System v1.0",
  };
}
