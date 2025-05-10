"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Ellipsis, Eye } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { CatalogService } from "@/services/catalogs";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useSearchParams } from "next/navigation";
import { Pagination } from "./table-pagination";
import { NameSearch } from "./name-search";

export default function Page() {
  const searchParams = useSearchParams();
  const name = searchParams.get("name") ?? "";
  const currentPage = Number(searchParams.get("page") ?? 1);
  const pageLimit = Number(searchParams.get("limit") ?? 10);

  // Function to fetch data (simulated)
  const { data: tableData, isLoading } = useQuery({
    queryKey: ["/p/catalogs", pageLimit, currentPage, name],
    queryFn: async () => {
      const result = await CatalogService.paged(currentPage, pageLimit, name);
      return result;
    },
    placeholderData: keepPreviousData,
  });

  return (
    <div className="container mx-auto">
      <div className="flex justify-between w-full mb-6">
        <h1 className="text-2xl font-bold text-indigo-500">Catalogs List</h1>
        <NameSearch
          placeholder="Search by Catalog Name"
          queryParamName="name"
          pageParamName="page"
          className="w-2/5"
        />
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow className="text-indigo-500">
              <TableHead className="text-indigo-600">Name</TableHead>
              <TableHead className="text-indigo-600">Country</TableHead>
              <TableHead className="text-indigo-600">Version</TableHead>
              <TableHead className="text-indigo-600">Notes</TableHead>
              <TableHead className="text-indigo-600">Central</TableHead>
              <TableHead className="text-indigo-600">Status</TableHead>
              <TableHead className="text-indigo-600 w-18">Action</TableHead>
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
                  <TableCell className="font-medium w-[300px]">
                    {item.name}
                  </TableCell>
                  <TableCell>{item.country}</TableCell>
                  <TableCell>{item.version}</TableCell>
                  <TableCell>
                    {item.notes && item.notes.length > 50 ? (
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Ellipsis className="hover:text-indigo-500 transition-transform duration-200 hover:scale-120" />
                          </TooltipTrigger>
                          <TooltipContent>
                            <p className="max-w-md break-words">{item.notes}</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    ) : (
                      item.notes
                    )}
                  </TableCell>
                  <TableCell>
                    {item.is_central ? (
                      <Badge variant="defaultIndigo">Yes</Badge>
                    ) : (
                      <Badge variant="outline">No</Badge>
                    )}
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        item.status === "completed"
                          ? "success"
                          : item.status === "failed"
                          ? "destructive"
                          : "secondary"
                      }
                    >
                      {item.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Link
                      className="flex w-full justify-center items-center cursor-pointer hover:text-indigo-500 transition-transform duration-200 hover:scale-120"
                      href={`/admin/catalogs/${item.id}`}
                    >
                      <Eye />
                    </Link>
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
  );
}
