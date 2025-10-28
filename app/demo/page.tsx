"use client";

import { useState } from "react";
import { UploadCard } from "@/components/UploadCard";
import { ResultCard } from "@/components/ResultCard";
import { DetectionResult, ContentType } from "@/types";
import { saveScan } from "@/lib/storage";

export default function DemoPage() {
  const [result, setResult] = useState<DetectionResult | null>(null);
  const [contentType, setContentType] = useState<ContentType>("TEXT");
  const [preview, setPreview] = useState<string>("");

  function handleResult(newResult: DetectionResult, type: ContentType, previewText?: string) {
    setResult(newResult);
    setContentType(type);
    setPreview(previewText || "");

    if (typeof window !== "undefined") {
      saveScan({
        id: `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        type,
        result: newResult.result,
        confidence: newResult.confidence,
        model_detected: newResult.model_detected,
        certificate_id: newResult.certificate_id,
        timestamp: newResult.timestamp,
        preview: previewText,
      });
    }
  }

  function handleNewScan() {
    setResult(null);
    setPreview("");
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-3">Content Analysis Demo</h1>
          <p className="text-muted-foreground">
            Upload or paste content to detect AI vs Human authorship
          </p>
        </div>

        <div className={`grid gap-8 ${result ? "lg:grid-cols-2" : "max-w-2xl mx-auto"}`}>
          {!result && <UploadCard onResult={handleResult} />}

          {result && (
            <>
              <div className="order-2 lg:order-1">
                <UploadCard onResult={handleResult} />
              </div>
              <div className="order-1 lg:order-2">
                <ResultCard
                  result={result}
                  contentType={contentType}
                  onNewScan={handleNewScan}
                />
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
