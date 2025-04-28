import { AlertTriangle } from "lucide-react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function CentralCatalogAlert() {
  return (
    <Alert variant="destructive">
      <AlertTriangle className="h-4 w-4" />
      <AlertTitle>Error</AlertTitle>
      <AlertDescription>
        Central catalog not found. Please click the button below to import the
        catalog.
        <Button
          variant="outline"
          className="border-red-500/50 hover:border-red-900/70 hover:text-red-900/70 hover:opacity-80"
        >
          <Link href="/admin/create-drug-catalog?isCentral=yes">
            Import central catalog
          </Link>
        </Button>
      </AlertDescription>
    </Alert>
  );
}

export function CatalogToAlert() {
  return (
    <Alert variant="destructive">
      <AlertTriangle className="h-4 w-4" />
      <AlertTitle>Error</AlertTitle>
      <AlertDescription>
        List of catalogs to map not found. Please click the button below to
        import the catalog.
        <Button
          variant="outline"
          className="border-red-500/50 hover:border-red-900/70 hover:text-red-900/70 hover:opacity-80"
        >
          <Link href="/admin/create-drug-catalog?isCentral=no">
            Import catalog
          </Link>
        </Button>
      </AlertDescription>
    </Alert>
  );
}
