import { format } from "date-fns";
import {
  CircleX,
  CheckCircle,
  Clock,
  FileText,
  AlertCircle,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { MappingTransaction } from "@/services/transactions";
import { TransactionVerify } from "./transaction-verify";
import Link from "next/link";

// Helper function to get status information
function getStatusInfo(status: string) {
  switch (status) {
    case "completed":
      return {
        color: "bg-green-100 hover:bg-green-50 text-green-800",
        icon: <CheckCircle className="h-4 w-4 mr-1" />,
        label: "Completed",
      };
    case "processing":
      return {
        color: "bg-yellow-100 hover:bg-yellow-50 text-yellow-800",
        icon: <Clock className="h-4 w-4 mr-1" />,
        label: "Processing",
      };
    case "created":
      return {
        color: "bg-blue-100 hover:bg-blue-50 text-blue-800",
        icon: <FileText className="h-4 w-4 mr-1" />,
        label: "Created",
      };
    case "failed":
      return {
        color: "bg-red-100 hover:bg-red-50 text-red-800",
        icon: <CircleX className="h-4 w-4 mr-1" />,
        label: "Failed",
      };
    default:
      return {
        color: "bg-gray-100 hover:bg-gray-50 text-gray-800",
        icon: <AlertCircle className="h-4 w-4 mr-1" />,
        label: status,
      };
  }
}

// Format date for display
const formatDate = (dateString: string) => {
  try {
    const date = new Date(dateString);
    return format(date, "MMM dd, yyyy HH:mm:ss");
  } catch {
    return dateString;
  }
};

// Component to display transaction details in expanded view
const TransactionDetails = ({
  transaction,
}: {
  transaction: MappingTransaction;
}) => {
  return (
    <div className="space-y-3 p-3">
      <div>
        <h3 className="text-xs font-medium text-muted-foreground">
          Transaction ID
        </h3>
        <div className="flex max-sm:flex-col gap-2">
          <p className="font-mono text-sm">{transaction.transaction_id}</p>
          <TransactionVerify transactionId={transaction.transaction_id} />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div>
          <h3 className="text-xs font-medium text-muted-foreground">
            Filename
          </h3>
          <p className="text-sm break-all">{transaction.filename}</p>
        </div>
        <div>
          <h3 className="text-xs font-medium text-muted-foreground">
            Created At
          </h3>
          <p className="text-sm">{formatDate(transaction.created_at)}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div>
          <h3 className="text-xs font-medium text-muted-foreground">
            Mapping ID
          </h3>
          <p
            className="text-sm font-mono truncate"
            title={transaction.mapping_id}
          >
            {transaction.mapping_id}
          </p>
        </div>
        <div>
          <h3 className="text-xs font-medium text-muted-foreground">
            Catalog ID (current)
          </h3>
          <p
            className="text-sm font-mono truncate"
            title={transaction.catalog_id}
          >
            {transaction.catalog_id}
          </p>
        </div>
        <div>
          <h3 className="text-xs font-medium text-muted-foreground">
            Related Catalog ID (mapped to)
          </h3>
          <Link
            href={`/admin/catalogs/${transaction.related_catalog_id}`}
            className="text-sm font-mono text-blue-600 underline truncate"
            title={transaction.related_catalog_id}
          >
            {transaction.related_catalog_id}
          </Link>
        </div>
      </div>

      <div>
        <h3 className="text-xs font-medium text-muted-foreground">
          File Checksum
        </h3>
        <p
          className="text-sm font-mono truncate"
          title={transaction.file_checksum}
        >
          {transaction.file_checksum}
        </p>
      </div>
    </div>
  );
};

// Component to display a group of transactions
const TransactionGroup = ({
  transactions,
}: {
  transactions: MappingTransaction[];
}) => {
  // Get the latest transaction (first in the array)
  const latestTransaction = transactions[0];
  const filename = latestTransaction.filename;
  const mappingId = latestTransaction.mapping_id;

  return (
    <Card>
      <CardContent>
        <div className="flex items-center justify-between mb-3">
          <Badge variant="outline" className="font-mono text-xs">
            {mappingId}
          </Badge>
        </div>

        <p className="text-sm mb-3 truncate" title={filename}>
          {filename}
        </p>

        <Accordion type="single" collapsible className="w-full">
          {transactions.map((transaction) => {
            const status = getStatusInfo(transaction.status);

            return (
              <AccordionItem
                key={transaction.transaction_id}
                value={transaction.transaction_id}
              >
                <AccordionTrigger className="py-2 text-sm hover:no-underline">
                  <div className="flex items-center gap-2">
                    <Badge
                      className={`${status.color} flex items-center gap-1`}
                    >
                      {status.icon}
                      <span className="text-xs">{transaction.status}</span>
                    </Badge>
                    <span className="text-xs text-muted-foreground ml-2">
                      {formatDate(transaction.created_at)}
                    </span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pb-0">
                  <TransactionDetails transaction={transaction} />
                </AccordionContent>
              </AccordionItem>
            );
          })}
        </Accordion>
      </CardContent>
    </Card>
  );
};

// Main component that receives the transaction groups array
export default function MappingTransactionViewer({
  transactionGroups,
}: {
  transactionGroups: MappingTransaction[][];
}) {
  if (!transactionGroups || transactionGroups.length === 0) return <></>;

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
            Mapping Transactions ({transactionGroups.length})
          </h1>
        </AccordionTrigger>
        <AccordionContent>
          <div className="space-y-2 pt-4">
            {transactionGroups.map((group, groupIndex) => (
              <TransactionGroup key={groupIndex} transactions={group} />
            ))}
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
