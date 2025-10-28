"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DetectionResult, ContentType, Certificate } from "@/types";
import { ConfidenceGauge } from "./ConfidenceGauge";
import { BadgePreview } from "./BadgePreview";
import { Copy, FileText, Award, RotateCcw, Check } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { buildCertificate } from "@/lib/mock";

interface ResultCardProps {
  result: DetectionResult;
  contentType: ContentType;
  onNewScan: () => void;
}

export function ResultCard({ result, contentType, onNewScan }: ResultCardProps) {
  const [badgeOpen, setBadgeOpen] = useState(false);
  const [certOpen, setCertOpen] = useState(false);
  const [copiedId, setCopiedId] = useState(false);
  const [copiedJSON, setCopiedJSON] = useState(false);

  const isAI = result.result === "AI_GENERATED";
  const certificate = buildCertificate(result, contentType);

  function copyId() {
    navigator.clipboard.writeText(result.certificate_id);
    setCopiedId(true);
    setTimeout(() => setCopiedId(false), 2000);
    toast.success("Certificate ID copied");
  }

  function copyCertJSON() {
    navigator.clipboard.writeText(JSON.stringify(certificate, null, 2));
    setCopiedJSON(true);
    setTimeout(() => setCopiedJSON(false), 2000);
    toast.success("Certificate JSON copied");
  }

  return (
    <>
      <Card className="animate-in slide-in-from-right-5 duration-500">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Analysis Result</span>
            <Badge variant={isAI ? "destructive" : "default"} className="text-sm">
              {result.result.replace("_", " ")}
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex justify-center">
            <ConfidenceGauge confidence={result.confidence} size={140} />
          </div>

          <div className="space-y-3">
            <div className="flex justify-between items-center p-3 bg-muted rounded-lg">
              <span className="text-sm text-muted-foreground">Model Detected</span>
              <span className="font-medium">{result.model_detected}</span>
            </div>

            <div className="flex justify-between items-center p-3 bg-muted rounded-lg">
              <span className="text-sm text-muted-foreground">Certificate ID</span>
              <div className="flex items-center gap-2">
                <code className="text-xs font-mono">{result.certificate_id}</code>
                <Button variant="ghost" size="icon" className="h-6 w-6" onClick={copyId}>
                  {copiedId ? (
                    <Check className="h-3 w-3 text-green-500" />
                  ) : (
                    <Copy className="h-3 w-3" />
                  )}
                </Button>
              </div>
            </div>

            <div className="flex justify-between items-center p-3 bg-muted rounded-lg">
              <span className="text-sm text-muted-foreground">Analyzed</span>
              <span className="text-sm">{new Date(result.timestamp).toLocaleString()}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Button variant="outline" onClick={() => setBadgeOpen(true)}>
              <Award className="mr-2 h-4 w-4" />
              Get Badge
            </Button>
            <Button variant="outline" onClick={() => setCertOpen(true)}>
              <FileText className="mr-2 h-4 w-4" />
              View Certificate
            </Button>
          </div>

          <div className="flex gap-3">
            <Button variant="outline" className="flex-1" onClick={copyCertJSON}>
              {copiedJSON ? (
                <Check className="mr-2 h-4 w-4 text-green-500" />
              ) : (
                <Copy className="mr-2 h-4 w-4" />
              )}
              Copy JSON
            </Button>
            <Button onClick={onNewScan} className="flex-1">
              <RotateCcw className="mr-2 h-4 w-4" />
              New Scan
            </Button>
          </div>
        </CardContent>
      </Card>

      <BadgePreview
        open={badgeOpen}
        onOpenChange={setBadgeOpen}
        certificateId={result.certificate_id}
      />

      <Dialog open={certOpen} onOpenChange={setCertOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Certificate Details</DialogTitle>
            <DialogDescription>
              Authenticity certificate for content analysis
            </DialogDescription>
          </DialogHeader>
          <pre className="bg-muted p-4 rounded-lg overflow-x-auto text-xs">
            <code>{JSON.stringify(certificate, null, 2)}</code>
          </pre>
        </DialogContent>
      </Dialog>
    </>
  );
}
