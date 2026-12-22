"use client";

import { Printer } from "lucide-react";

export default function PrintBrochureButton({
  className = "btn-secondary",
}: {
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className={className}
    >
      <Printer className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>Print / Save as PDF</span>
    </button>
  );
}
