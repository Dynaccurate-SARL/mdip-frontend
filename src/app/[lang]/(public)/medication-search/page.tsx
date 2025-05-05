"use client";

import {
  AutoSuggestInput,
  Suggestion,
} from "@/components/ui/auto-suggest-input";
import { Button } from "@/components/ui/button";
import { clog } from "@/lib/utils";
import { api } from "@/services/api";
import { Search } from "lucide-react";
import React, { useState } from "react";
import SearchItem from "./search-item";
import { useRouter } from "next/navigation";

interface DrugsSuggestions {
  drug_id: string;
  drug_name: string;
  drug_code: string;
}

async function fetchSuggestions(query: string): Promise<Suggestion[]> {
  const response = await api<DrugsSuggestions[]>(
    `/drugs?drugnc=${query}&limit=10`
  );
  if (!response.ok) {
    return [];
  }
  const data = await response.json();
  return data.map((item) => {
    return {
      id: item.drug_id,
      text: item.drug_name,
    };
  });
}

export default function MedicationSearchPage() {
  const [searchResults, setSearchResults] = useState<DrugsSuggestions[]>([]);
  const [hasSuggestions, setHasSuggestions] = useState(false);
  const [value, setValue] = useState("");
  const router = useRouter()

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
    const response = await api<DrugsSuggestions[]>(`/drugs?drugnc=${value}`);
    if (!response.ok) setSearchResults([]);
    setSearchResults(await response.json());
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
                loadSuggestions={fetchSuggestions}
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
              disabled={!hasSuggestions || value.length < 3}
            >
              Search
            </Button>
          </form>
        </div>
        <div className="lg:w-4/6 xl:w-3/6 mx-auto space-y-5">
          {searchResults.map((item) => (
            <SearchItem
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
