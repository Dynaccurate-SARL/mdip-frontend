"use client";

import { AlertCircle, CheckCircle, LoaderCircle } from "lucide-react";
import { TransactionService } from "@/services/transactions";
import { useQuery } from "@tanstack/react-query";

export function TransactionVerify({
  transactionId,
}: {
  transactionId: string;
}) {
  const { data, refetch, isFetching } = useQuery({
    queryKey: ["transactionVerification", transactionId],
    queryFn: async () => {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      return TransactionService.verify(transactionId)
    },
    enabled: false, // disables automatic request
  });

  return (
    <div className="ml-1">
      {data === undefined &&
        (isFetching ? (
          <LoaderCircle className="h-4 w-4 animate-spin" />
        ) : (
          <button
            onClick={() => refetch()}
            className="text-sm px-2 max-sm:py-2 hover:bg-green-600 hover:text-white rounded-full max-sm:rounded-sm cursor-pointer bg-gray-100 transition-all duration-200 hover:scale-105"
          >
            Check consistency
          </button>
        ))}
      {data !== undefined &&
        (data ? (
          <div className="flex items-center text-green-600">
            <CheckCircle className="h-4 w-4 mr-1" />
            Valid
          </div>
        ) : (
          <div className="flex items-center text-red-600">
            <AlertCircle className="h-4 w-4 mr-1" />
            Invalid
          </div>
        ))}
    </div>
  );
}
