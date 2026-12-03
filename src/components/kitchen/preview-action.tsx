"use client";

import { Info } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type PreviewActionProps = {
  label: string;
  note: string;
  variant?: "default" | "outline";
  className?: string;
};

/** A clearly labelled action for a flow that connects with the shared kitchen. */
export function PreviewAction({ label, note, variant = "default", className }: PreviewActionProps) {
  const [shown, setShown] = useState(false);

  return (
    <div className={cn("flex flex-col items-start gap-2", className)}>
      <Button type="button" variant={variant} className="rounded-full px-5" onClick={() => setShown(true)}>
        {label}
      </Button>
      {shown ? (
        <p
          role="status"
          className="flex max-w-xs items-start gap-2 rounded-xl bg-secondary px-3 py-2 text-[12px] text-secondary-foreground"
        >
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          {note}
        </p>
      ) : null}
    </div>
  );
}
