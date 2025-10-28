"use client";

import { Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useState } from "react";
import { toast } from "sonner";

interface BadgePreviewProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  certificateId: string;
}

export function BadgePreview({ open, onOpenChange, certificateId }: BadgePreviewProps) {
  const [copiedScript, setCopiedScript] = useState(false);
  const [copiedCSS, setCopiedCSS] = useState(false);

  const scriptSnippet = `<script async src="https://demo.aicag.app/badge.js" data-cert="${certificateId}"></script>
<div class="aicag-badge"></div>`;

  const cssSnippet = `.aicag-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 0.5rem;
  font-size: 0.875rem;
  font-weight: 600;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}`;

  function copyToClipboard(text: string, type: "script" | "css") {
    navigator.clipboard.writeText(text);

    if (type === "script") {
      setCopiedScript(true);
      setTimeout(() => setCopiedScript(false), 2000);
    } else {
      setCopiedCSS(true);
      setTimeout(() => setCopiedCSS(false), 2000);
    }

    toast.success("Copied to clipboard");
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Embeddable Badge</DialogTitle>
          <DialogDescription>
            Add this badge to your website to show content authenticity verification.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-semibold">HTML Snippet</h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => copyToClipboard(scriptSnippet, "script")}
              >
                {copiedScript ? (
                  <Check className="h-4 w-4 text-green-500" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </Button>
            </div>
            <pre className="bg-muted p-4 rounded-lg overflow-x-auto text-xs">
              <code>{scriptSnippet}</code>
            </pre>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-semibold">CSS Fallback (Optional)</h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => copyToClipboard(cssSnippet, "css")}
              >
                {copiedCSS ? (
                  <Check className="h-4 w-4 text-green-500" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </Button>
            </div>
            <pre className="bg-muted p-4 rounded-lg overflow-x-auto text-xs">
              <code>{cssSnippet}</code>
            </pre>
          </div>

          <div className="border rounded-lg p-4 bg-gradient-to-br from-background to-muted">
            <p className="text-sm text-muted-foreground mb-3">Preview:</p>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg text-sm font-semibold shadow-lg">
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Verified by AICAG
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
