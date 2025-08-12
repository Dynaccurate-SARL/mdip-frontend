"use client";

import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { parseAsInteger, parseAsString, useQueryStates } from "nuqs";

export function NameSearch({
  queryParamName,
  pageParamName,
  className,
  placeholder,
  minLength = 3,
}: {
  queryParamName: string;
  pageParamName: string;
  className?: string;
  placeholder?: string;
  minLength?: number;
}) {
  const [params, setParams] = useQueryStates({
    [pageParamName]: parseAsInteger,
    [queryParamName]: parseAsString,
  });

  // function handleClear() {
  //   setParams({
  //     [pageParamName]: 1,
  //     [queryParamName]: "",
  //   });
  // }

  function handleChange(newValue: string) {
    if (params.queryParamName === newValue) return;
    setParams({
      [pageParamName]: 1,
      [queryParamName]: newValue,
    });
  }

  return (
    <div className={className}>
      <div className="relative w-full">
        <Search className="absolute left-2 top-2.5 h-5 w-5 text-muted-foreground" />
        <Input
          placeholder={placeholder}
          className="pl-8 rounded-md"
          onChange={(e) => {
            const v = e.target.value;
            if (v.length === 0) handleChange("");
            if (v.length < minLength) return;
            handleChange(v);
          }}
        />
        {/* <X
          className={cn(
            "absolute right-2 top-2.5 h-5 w-5 text-muted-foreground cursor-pointer",
            params.queryParamName ? "hidden" : "block"
          )}
          onClick={handleClear}
        /> */}
      </div>
    </div>
  );
}
