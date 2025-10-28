"use client";

import { useState, useEffect } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Scan, ContentType, Verdict } from "@/types";
import { getScans, clearScans } from "@/lib/storage";
import { Trash2, Copy } from "lucide-react";
import { toast } from "sonner";

export function HistoryTable() {
  const [scans, setScans] = useState<Scan[]>([]);
  const [filteredScans, setFilteredScans] = useState<Scan[]>([]);
  const [typeFilter, setTypeFilter] = useState<ContentType | "ALL">("ALL");
  const [verdictFilter, setVerdictFilter] = useState<Verdict | "ALL">("ALL");
  const [confirmOpen, setConfirmOpen] = useState(false);

  useEffect(() => {
    loadScans();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [scans, typeFilter, verdictFilter]);

  function loadScans() {
    setScans(getScans());
  }

  function applyFilters() {
    let filtered = [...scans];

    if (typeFilter !== "ALL") {
      filtered = filtered.filter((s) => s.type === typeFilter);
    }

    if (verdictFilter !== "ALL") {
      filtered = filtered.filter((s) => s.result === verdictFilter);
    }

    setFilteredScans(filtered);
  }

  function handleClearHistory() {
    clearScans();
    setScans([]);
    setConfirmOpen(false);
    toast.success("History cleared");
  }

  function copyCertId(id: string) {
    navigator.clipboard.writeText(id);
    toast.success("Certificate ID copied");
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-4 justify-between">
        <div className="flex gap-2">
          <Select value={typeFilter} onValueChange={(v) => setTypeFilter(v as ContentType | "ALL")}>
            <SelectTrigger className="w-[130px]">
              <SelectValue placeholder="Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ALL">All Types</SelectItem>
              <SelectItem value="TEXT">Text</SelectItem>
              <SelectItem value="IMAGE">Image</SelectItem>
              <SelectItem value="AUDIO">Audio</SelectItem>
              <SelectItem value="VIDEO">Video</SelectItem>
            </SelectContent>
          </Select>

          <Select value={verdictFilter} onValueChange={(v) => setVerdictFilter(v as Verdict | "ALL")}>
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="Verdict" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ALL">All Verdicts</SelectItem>
              <SelectItem value="AI_GENERATED">AI Generated</SelectItem>
              <SelectItem value="HUMAN">Human</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {scans.length > 0 && (
          <Button variant="destructive" onClick={() => setConfirmOpen(true)}>
            <Trash2 className="mr-2 h-4 w-4" />
            Clear History
          </Button>
        )}
      </div>

      {filteredScans.length === 0 ? (
        <div className="text-center py-12 border rounded-lg bg-muted/20">
          <p className="text-muted-foreground mb-4">
            {scans.length === 0 ? "No scans yet" : "No scans match your filters"}
          </p>
          {scans.length === 0 && (
            <Button asChild>
              <a href="/demo">Start Your First Scan</a>
            </Button>
          )}
        </div>
      ) : (
        <div className="border rounded-lg overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Time</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Verdict</TableHead>
                <TableHead className="text-right">Confidence</TableHead>
                <TableHead>Model</TableHead>
                <TableHead>Certificate ID</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredScans.map((scan) => (
                <TableRow key={scan.id}>
                  <TableCell className="whitespace-nowrap">
                    {new Date(scan.timestamp).toLocaleDateString()}{" "}
                    {new Date(scan.timestamp).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{scan.type}</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant={scan.result === "AI_GENERATED" ? "destructive" : "default"}>
                      {scan.result.replace("_", " ")}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right font-medium">
                    {Math.round(scan.confidence * 100)}%
                  </TableCell>
                  <TableCell className="text-sm">{scan.model_detected}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <code className="text-xs">{scan.certificate_id}</code>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6"
                        onClick={() => copyCertId(scan.certificate_id)}
                      >
                        <Copy className="h-3 w-3" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      <AlertDialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Clear History?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete all {scans.length} scan{scans.length !== 1 && "s"} from
              your local history. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleClearHistory}>Clear History</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
