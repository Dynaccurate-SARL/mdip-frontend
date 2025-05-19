"use client";
import { format } from "date-fns";
import { enUS } from "date-fns/locale";
import { CheckCircle, Clock, FileText, AlertCircle } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { MappingTransaction } from "@/services/transactions";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

// Component to display transaction details
const TransactionDetails = ({
  transaction,
}: {
  transaction: MappingTransaction;
}) => {
  // Format date for display
  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return format(date, "MMMM dd, yyyy 'at' HH:mm:ss", { locale: enUS });
    } catch (error) {
      return dateString;
    }
  };

  // Determine color and icon based on status
  const getStatusInfo = (status: string) => {
    switch (status) {
      case "completed":
        return {
          color: "bg-green-100 text-green-800 hover:bg-green-200",
          icon: <CheckCircle className="h-4 w-4 mr-1" />,
          label: "Completed",
        };
      case "processing":
        return {
          color: "bg-yellow-100 text-yellow-800 hover:bg-yellow-200",
          icon: <Clock className="h-4 w-4 mr-1" />,
          label: "Processing",
        };
      case "created":
        return {
          color: "bg-blue-100 text-blue-800 hover:bg-blue-200",
          icon: <FileText className="h-4 w-4 mr-1" />,
          label: "Created",
        };
      default:
        return {
          color: "bg-gray-100 text-gray-800 hover:bg-gray-200",
          icon: <AlertCircle className="h-4 w-4 mr-1" />,
          label: status,
        };
    }
  };

  const statusInfo = getStatusInfo(transaction.status);

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-medium text-muted-foreground">
            Transaction ID
          </h3>
          <p className="font-mono text-sm">{transaction.transaction_id}</p>
        </div>
        <Badge className={`${statusInfo.color} flex items-center self-start`}>
          {statusInfo.icon}
          {statusInfo.label}
        </Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <h3 className="text-sm font-medium text-muted-foreground">
            Filename
          </h3>
          <p className="text-sm break-all">{transaction.filename}</p>
        </div>
        <div>
          <h3 className="text-sm font-medium text-muted-foreground">
            Checksum
          </h3>
          <p
            className="text-sm font-mono truncate"
            title={transaction.file_checksum}
          >
            {transaction.file_checksum.substring(0, 16)}...
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <h3 className="text-sm font-medium text-muted-foreground">
            Created At
          </h3>
          <p className="text-sm">{formatDate(transaction.created_at)}</p>
          <p className="text-xs text-muted-foreground">
            Timezone: {transaction.created_at_tz}
          </p>
        </div>
        <div>
          <h3 className="text-sm font-medium text-muted-foreground">
            Catalog ID
          </h3>
          <p className="text-sm font-mono">{transaction.catalog_id}</p>
        </div>
      </div>
    </div>
  );
};

// Main component that receives the transaction array
export default function TransactionViewer({
  transactions,
}: {
  transactions: MappingTransaction[];
}) {
  if (!transactions || transactions.length === 0) return <></>;

  // Get the first transaction
  const firstTransaction = transactions[0];

  // Check if there are more transactions beyond the first
  const hasMoreTransactions = transactions.length > 1;
  const remainingTransactions = transactions.slice(1);

  return (
    <Accordion
      defaultValue="transactions"
      type="single"
      collapsible
      className="w-full"
    >
      <AccordionItem value="transactions">
        <AccordionTrigger className="hover:no-underline py-1">
          <h1 className="text-2xl font-bold text-indigo-500">
            Import Transactions
          </h1>
        </AccordionTrigger>
        <AccordionContent>
          <div className="space-y-4 pt-4">
            {/* Card for the first transaction */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-bold text-indigo-500">
                  Latest Transaction Details
                </CardTitle>
              </CardHeader>
              <CardContent>
                <TransactionDetails transaction={firstTransaction} />
              </CardContent>
            </Card>

            {/* Accordion for additional transactions */}
            {hasMoreTransactions && (
              <Card>
                <CardHeader>
                  <CardTitle>
                    <h2 className="text-lg font-bold text-indigo-500">
                      Transaction History ({remainingTransactions.length})
                    </h2>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Accordion type="single" collapsible className="w-full">
                    {remainingTransactions.map((transaction, index) => (
                      <AccordionItem
                        key={transaction.transaction_id}
                        value={`item-${index}`}
                      >
                        <AccordionTrigger className="hover:no-underline">
                          <div className="flex items-center gap-2 text-left">
                            <span className="font-medium">
                              Transaction {index + 2}
                            </span>
                            <Badge
                              className={`${
                                getStatusInfo(transaction.status).color
                              } flex items-center ml-2`}
                            >
                              {getStatusInfo(transaction.status).icon}
                              {getStatusInfo(transaction.status).label}
                            </Badge>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent>
                          <div className="pt-4">
                            <TransactionDetails transaction={transaction} />
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </CardContent>
              </Card>
            )}
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}

// Helper function to get status information
function getStatusInfo(status: string) {
  switch (status) {
    case "completed":
      return {
        color: "bg-green-100 text-green-800 hover:bg-green-200",
        icon: <CheckCircle className="h-4 w-4 mr-1" />,
        label: "Completed",
      };
    case "processing":
      return {
        color: "bg-yellow-100 text-yellow-800 hover:bg-yellow-200",
        icon: <Clock className="h-4 w-4 mr-1" />,
        label: "Processing",
      };
    case "created":
      return {
        color: "bg-blue-100 text-blue-800 hover:bg-blue-200",
        icon: <FileText className="h-4 w-4 mr-1" />,
        label: "Created",
      };
    default:
      return {
        color: "bg-gray-100 text-gray-800 hover:bg-gray-200",
        icon: <AlertCircle className="h-4 w-4 mr-1" />,
        label: status,
      };
  }
}
