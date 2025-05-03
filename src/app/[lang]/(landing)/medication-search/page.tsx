"use client";

import {
  AutoSuggestInput,
  Suggestion,
} from "@/components/ui/auto-suggest-input";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
import { useState } from "react";

// Example API function that returns a promise with suggestions
const fetchSuggestions = async (query: string): Promise<Suggestion[]> => {
  // Simulate API call delay
  await new Promise((resolve) => setTimeout(resolve, 500));

  // Mock data
  const allSuggestions = [
    { id: "1", text: "React", category: "Framework" },
    { id: "2", text: "React Native", category: "Mobile" },
    { id: "3", text: "React Router", category: "Library" },
    { id: "4", text: "React Query", category: "Library" },
    { id: "5", text: "React Hook Form", category: "Library" },
    { id: "6", text: "JavaScript", category: "Language" },
    { id: "7", text: "TypeScript", category: "Language" },
    { id: "8", text: "Next.js", category: "Framework" },
    { id: "9", text: "Node.js", category: "Runtime" },
    { id: "10", text: "Express.js", category: "Framework" },
  ];

  // Filter suggestions based on query
  return allSuggestions.filter((suggestion) =>
    suggestion.text.toLowerCase().includes(query.toLowerCase())
  );
};

export default function MedicationSearchPage() {
  const [hasSuggestions, setHasSuggestions] = useState(false);
  const [value, setValue] = useState("");

  function handleSuggestionChosen(suggestion: Suggestion) {
    console.log("Selected suggestion:", suggestion);
  }

  function handleOnChange(value: string) {
    console.log("Value:", value);
    setValue(value);
  }

  function handleOnSubmit() {
    console.log("Form submitted with value:", value);
  }

  return (
    <>
      <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 ">
        <div className="flex w-full lg:w-4/6 xl:w-3/6 mx-auto text-center flex-col justify-center space-y-4 px-4 md:px-6">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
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
            <Button onClick={handleOnSubmit} disabled={!hasSuggestions || value.length < 3}>
              Search
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
