"use client";

import { HistoryTable } from "@/components/HistoryTable";

export default function HistoryPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-3">Scan History</h1>
          <p className="text-muted-foreground">
            View all your past content analysis scans stored locally in your browser
          </p>
        </div>

        <HistoryTable />
      </div>
    </div>
  );
}
