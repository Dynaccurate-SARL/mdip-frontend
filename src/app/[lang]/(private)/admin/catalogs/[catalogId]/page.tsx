"use client";

import { use } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { DrugPropertyDialog } from "./property-dialog";
import { DrugService } from "@/services/drugs";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useSearchParams } from "next/navigation";
import { Pagination } from "../table-pagination";
import { NameSearch } from "../name-search";
import ImportTransactionViewer from "./import-transaction-viewer";
import { TransactionService } from "@/services/transactions";
import MappingTransactionViewer from "./mapping-transaction-viewer";

export default function Page({
  params,
}: {
  params: Promise<{ catalogId: string }>;
}) {
  const { catalogId } = use(params);
  const searchParams = useSearchParams();
  const drugnc = searchParams.get("drugnc") ?? "";
  const currentPage = Number(searchParams.get("page") ?? 1);
  const pageLimit = Number(searchParams.get("limit") ?? 10);

  const { data: tableData, isLoading } = useQuery({
    queryKey: ["/p/drugs", catalogId, pageLimit, currentPage, drugnc],
    queryFn: async () => {
      const result = await DrugService.paged(
        catalogId,
        currentPage,
        pageLimit,
        drugnc
      );
      return result;
    },
    placeholderData: keepPreviousData,
  });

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
    <div className="container mx-auto space-y-8">
      <div>
        <div className="flex max-md:flex-col justify-between gap-8 w-full mb-6">
          <h1 className="text-2xl font-bold text-indigo-500">Catalog Drugs</h1>
          <NameSearch
            placeholder="Search by Drug Name and Code"
            queryParamName="drugnc"
            pageParamName="page"
            className="w-3/5 max-md:w-full"
          />
        </div>

        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-indigo-600">Code</TableHead>
                <TableHead className="text-indigo-600">Name</TableHead>
                <TableHead className="text-indigo-600">Properties</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-10">
                    Loading data...
                  </TableCell>
                </TableRow>
              ) : tableData?.data.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-10">
                    No data found
                  </TableCell>
                </TableRow>
              ) : (
                tableData?.data.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="w-60 font-medium">
                      {item.drug_code}
                    </TableCell>
                    <TableCell className="font-medium">
                      {item.drug_name}
                    </TableCell>
                    <TableCell className="w-24">
                      <DrugPropertyDialog
                        drugName={item.drug_name}
                        drugCode={item.drug_code}
                        properties={item.properties}
                      />
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
        {tableData && (
          <Pagination
            loading={isLoading}
            length={tableData.data.length}
            page={tableData.page}
            total={tableData.total}
            limit={tableData.limit}
          />
        )}
      </div>

      <div className="space-y-4">
        <ImportTransactionViewer transactions={importTransactions ?? []} />
        <MappingTransactionViewer
          transactionGroups={mappingTransactions ?? []}
        />
      </div>
    </div>
  );
}
