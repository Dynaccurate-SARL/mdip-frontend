import { Search, AlertCircle } from "lucide-react";

interface NoResultsFoundProps {
  searchTerm?: string;
  message?: string;
  suggestion?: string;
}

export function NoResultsFound({
  searchTerm = "",
  message = "No results found",
}: NoResultsFoundProps) {
  return (
    <div className="flex flex-col items-center justify-center p-8 text-center rounded-lg min-h-[300px] w-full">
      <div className="bg-white p-6 rounded-full mb-4 shadow-sm">
        <Search className="h-10 w-10 text-sky-500" strokeWidth={1.5} />
      </div>
      <h3 className="text-2xl font-semibold text-gray-800 mb-2">{message}</h3>
      {searchTerm && (
        <p className="text-gray-600 mb-4">
          We couldn't find any results for drug id{" "}
          <span className="font-medium">"{searchTerm}"</span>
        </p>
      )}
    </div>
  );
}
