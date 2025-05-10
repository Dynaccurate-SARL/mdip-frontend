"use client";

import { parseAsInteger, useQueryState } from "nuqs";
import { Button } from "@/components/ui/button";
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function Pagination({
  limitOptions = [10, 20, 50, 100],
  ...props
}: {
  loading: boolean;
  length: number;
  page: number;
  total: number;
  limit: number;
  limitOptions?: number[];
}) {
  const [, setLimit] = useQueryState("limit", parseAsInteger.withDefault(10));
  const [, setCurrentPage] = useQueryState(
    "page",
    parseAsInteger.withDefault(1)
  );

  const totalPages = Math.ceil(props.total / props.limit);

  // Navigation functions
  const goToFirstPage = () => setCurrentPage(1);
  const goToLastPage = () => setCurrentPage(totalPages);
  const goToPreviousPage = () =>
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  const goToNextPage = () =>
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));

  // Handle limit change
  const handleLimitChange = (value: string) => {
    const newLimit = Number.parseInt(value, 10);
    setLimit(newLimit);
    // Reset to first page when changing limit
    setCurrentPage(1);
  };

  return (
    <div className="flex items-center justify-between mt-4">
      <div className="text-sm text-muted-foreground">
        {props.length} of {props.total} records
      </div>
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2 max-md:hidden">
          <span className="text-sm">Limit:</span>
          <Select
            value={props.limit.toString()}
            onValueChange={handleLimitChange}
          >
            <SelectTrigger className="w-[80px] rounded-md">
              <SelectValue placeholder="10" />
            </SelectTrigger>
            <SelectContent>
              {limitOptions.map((size) => (
                <SelectItem key={size} value={size.toString()}>
                  {size}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            onClick={goToFirstPage}
            disabled={props.page === 1 || props.loading}
            title="First page"
          >
            <ChevronsLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            onClick={goToPreviousPage}
            disabled={props.page === 1 || props.loading}
            title="Previous page"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>

          <span className="text-sm font-medium">
            {props.page} of {totalPages}
          </span>

          <Button
            variant="outline"
            onClick={goToNextPage}
            disabled={props.page === totalPages || props.loading}
            title="Next page"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            onClick={goToLastPage}
            disabled={props.page === totalPages || props.loading}
            title="Last page"
          >
            <ChevronsRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
