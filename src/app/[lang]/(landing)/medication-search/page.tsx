"use client";

import {
  AutoSuggestInput,
  Suggestion,
} from "@/components/ui/auto-suggest-input";
import { Button } from "@/components/ui/button";
import { clog } from "@/lib/utils";
import { api } from "@/services/api";
import { Search } from "lucide-react";
import { useState } from "react";

interface DrugsSuggestions {
  drug_id: string;
  drug_name: string;
}

async function fetchSuggestions(query: string): Promise<Suggestion[]> {
  const response = await api<DrugsSuggestions[]>(`/drugs?drugnc=${query}`);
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
  const [hasSuggestions, setHasSuggestions] = useState(false);
  const [value, setValue] = useState("");

  function handleSuggestionChosen(suggestion: Suggestion) {
    clog("Selected suggestion:", suggestion);
  }

  function handleOnChange(value: string) {
    clog("Value:", value);
    setValue(value);
  }

  function handleOnSubmit() {
    clog("Form submitted with value:", value);
  }

  return (
    <>
      <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 ">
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
          <div className="flex gap-2 max-md:flex-col">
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
              onClick={handleOnSubmit}
              disabled={!hasSuggestions || value.length < 3}
            >
              Search
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
