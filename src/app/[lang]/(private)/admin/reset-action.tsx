"use client";

import { resetMedicationSearchCache } from "@/actions/medication-search";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

async function reset() {
  await resetMedicationSearchCache();
  toast.success("Medication search cache reset successfully");
}

export function MedicationSearchResetButton({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <>
      <Button variant="outline" onClick={reset} className={className}>
        {children}
      </Button>
    </>
  );
}
