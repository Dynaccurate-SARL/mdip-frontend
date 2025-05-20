"use client";

import { useQuery } from "@tanstack/react-query";
import { TransactionService } from "@/services/transactions";
import ImportTransactionViewer from "./import-transaction-viewer";
import MappingTransactionViewer from "./mapping-transaction-viewer";

export function CatalogTransactions({ catalogId }: { catalogId: string }) {
  const { data: importTransactions } = useQuery({
    queryKey: ["importTransactions", catalogId],
    queryFn: async () => {
      const result = await TransactionService.catalogImport(catalogId);
      return result;
    },
    placeholderData: [],
  });

  const { data: mappingTransactions } = useQuery({
    queryKey: ["mappingTransactions", catalogId],
    queryFn: async () => {
      const result = await TransactionService.catalogMapping(catalogId);
      return result;
    },
    placeholderData: [],
  });

  return (
    <div className="space-y-4">
      <ImportTransactionViewer transactions={importTransactions ?? []} />
      <MappingTransactionViewer transactionGroups={mappingTransactions ?? []} />
    </div>
  );
}
