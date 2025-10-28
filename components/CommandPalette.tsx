"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { FileText, Image, History, Palette } from "lucide-react";

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  function navigate(path: string) {
    router.push(path);
    setOpen(false);
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent side="top" className="max-w-2xl mx-auto">
        <SheetHeader>
          <SheetTitle>Quick Actions</SheetTitle>
          <SheetDescription>
            Press <kbd className="px-2 py-1 bg-muted rounded text-xs">Cmd/Ctrl+K</kbd> to toggle
          </SheetDescription>
        </SheetHeader>

        <div className="grid gap-2 mt-6">
          <Button
            variant="outline"
            className="justify-start"
            onClick={() => navigate("/demo")}
          >
            <FileText className="mr-2 h-4 w-4" />
            New Text Scan
          </Button>

          <Button
            variant="outline"
            className="justify-start"
            onClick={() => navigate("/demo")}
          >
            <Image className="mr-2 h-4 w-4" />
            New Image Scan
          </Button>

          <Button
            variant="outline"
            className="justify-start"
            onClick={() => navigate("/history")}
          >
            <History className="mr-2 h-4 w-4" />
            Open History
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
