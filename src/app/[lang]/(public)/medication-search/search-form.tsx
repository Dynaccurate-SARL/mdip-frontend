"use client";

import {
  AutoSuggestInput,
  Suggestion,
} from "@/components/ui/auto-suggest-input";
import { Button } from "@/components/ui/button";
import { clog } from "@/lib/utils";
import { Search } from "lucide-react";
import React, { useState } from "react";
import SearchResultItem from "./search-result-item";
import { useRouter } from "next/navigation";
import { DrugsApiResponse, DrugService } from "@/services/drugs";

export function MedicationSearchForm() {
  const [searchResults, setSearchResults] = useState<DrugsApiResponse[]>([]);
  const [hasSuggestions, setHasSuggestions] = useState(false);
  const [value, setValue] = useState("");
  const router = useRouter();

  function handleSuggestionChosen(suggestion: Suggestion) {
    clog("Selected suggestion:", suggestion);
    router.push(`/medication-search/${suggestion.id}`);
  }

  function handleOnChange(value: string) {
    clog("Value:", value);
    setValue(value);
  }

  async function handleOnSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    clog("Form submitted with value:", value);
    const results = await DrugService.search(value);
    setSearchResults(results);
  }

  return (
    <>
      <section className="w-full py-12 my-auto space-y-16">
        <div className="flex w-full lg:w-4/6 xl:w-3/6 mx-auto text-center flex-col justify-center space-y-4 px-4 md:px-6">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none text-indigo-800">
              Medication Search
            </h1>
            <p className="max-w-[600px] text-muted-foreground md:text-xl">
              Find international equivalents by searching for a medication
              below.
            </p>
          </div>
          <form
            onSubmit={handleOnSubmit}
            className="flex gap-2 max-md:flex-col"
          >
            <div className="flex-1 relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <AutoSuggestInput
                loadSuggestions={DrugService.searchSuggestions}
                onChosen={handleSuggestionChosen}
                onChange={handleOnChange}
                hasSuggestions={setHasSuggestions}
                placeholder="Search for a medication..."
                className="bg-background"
                minChars={3}
                debounceTime={300}
              />
            </div>
            <Button
              variant="defaultIndigo"
              type="submit"
              // disabled={!hasSuggestions || value.length < 3}
            >
              Search
            </Button>
          </form>
        </div>
        <div className="lg:w-4/6 xl:w-3/6 mx-auto space-y-5">
          {searchResults.map((item) => (
            <SearchResultItem
              key={item.drug_id}
              id={item.drug_id}
              drug_name={item.drug_name}
              drug_code={item.drug_code}
            />
          ))}
        </div>
      </section>
    </>
  );
}
