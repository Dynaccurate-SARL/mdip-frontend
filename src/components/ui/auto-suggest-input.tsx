"use client";

import type React from "react";

import { useState, useEffect, useRef } from "react";
import { Search, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { cerror, cn } from "@/lib/utils";

export interface Suggestion {
  id: string;
  text: string;
}

export interface AutoSuggestInputProps<TSuggestion> {
  /**
   * Function that returns a promise with suggestions based on the input
   */
  loadSuggestions: (query: string) => Promise<TSuggestion[]>;

  /**
   * Callback function triggered when suggestions are available
   */
  hasSuggestions?: (hasSuggestions: boolean) => void;

  /**
   * Callback function that receives the selected suggestion
   */
  onChosen: (suggestion: TSuggestion) => void;

  /**
   * Callback function triggered on input value change
   */
  onChange?: (value: string) => void;

  /**
   * Placeholder text for the input
   */
  placeholder?: string;

  /**
   * Minimum number of characters before triggering suggestions
   */
  minChars?: number;

  /**
   * Debounce time in milliseconds
   */
  debounceTime?: number;

  /**
   * Initial value for the input
   */
  initialValue?: string;

  /**
   * CSS class name for the input container
   */
  className?: string;
}

export function AutoSuggestInput<TSuggestion extends Suggestion>({
  placeholder = "Search...",
  minChars = 3,
  debounceTime = 300,
  initialValue = "",
  hasSuggestions,
  loadSuggestions,
  ...props
}: AutoSuggestInputProps<TSuggestion>) {
  const [query, setQuery] = useState(initialValue);
  const [suggestions, setSuggestions] = useState<TSuggestion[]>([]);
  const [loading, setLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const suggestionsRef = useRef<HTMLUListElement>(null);

  // Debounce function to avoid too many API calls
  useEffect(() => {
    const fetchSuggestionss = async (searchQuery: string) => {
      setLoading(true);
      try {
        const results = await loadSuggestions(searchQuery);
        if (hasSuggestions) hasSuggestions(results.length > 0);

        setSuggestions(results);
        setShowSuggestions(true);
      } catch (error) {
        cerror("Error fetching suggestions:", error);
        setSuggestions([]);
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(() => {
      if (query.length >= minChars) {
        fetchSuggestionss(query);
      } else {
        setSuggestions([]);
        setShowSuggestions(false);
      }
    }, debounceTime);

    return () => clearTimeout(timer);
  }, [query, minChars, debounceTime, hasSuggestions, loadSuggestions]);

  // Handle click outside to close suggestions
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        suggestionsRef.current &&
        !suggestionsRef.current.contains(event.target as Node) &&
        !inputRef.current?.contains(event.target as Node)
      ) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function handleKeyDown(e: React.KeyboardEvent) {
    // Arrow down
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) =>
        prev < suggestions.length - 1 ? prev + 1 : prev
      );
    }
    // Arrow up
    else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev > 0 ? prev - 1 : prev));
    }
    // Enter
    else if (e.key === "Enter" && selectedIndex >= 0) {
      e.preventDefault();
      handleSelectSuggestion(suggestions[selectedIndex]);
    }
    // Escape
    else if (e.key === "Escape") {
      setShowSuggestions(false);
    }
  }

  function handleSelectSuggestion(suggestion: TSuggestion) {
    setQuery(suggestion.text);
    setShowSuggestions(false);
    setSelectedIndex(-1);
    props.onChosen(suggestion);
    inputRef.current?.focus();
  }

  return (
    <div className={cn("relative w-full", props.className)}>
      <div className="relative">
        <Input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            if (props.onChange) props.onChange(e.target.value);
          }}
          onKeyDown={handleKeyDown}
          onFocus={() => query.length >= minChars && setShowSuggestions(true)}
          placeholder={placeholder}
          className="pl-10"
          aria-label="Search with suggestions"
          aria-expanded={showSuggestions}
          aria-autocomplete="list"
          aria-controls={showSuggestions ? "suggestions-list" : undefined}
          aria-activedescendant={
            selectedIndex >= 0 && suggestions[selectedIndex]
              ? `suggestion-${suggestions[selectedIndex].id}`
              : undefined
          }
        />
        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
          {loading ? (
            <Loader2 className="h-4 w-4 text-muted-foreground animate-spin" />
          ) : (
            <Search className="h-4 w-4 text-muted-foreground" />
          )}
        </div>
      </div>

      {showSuggestions && suggestions.length > 0 && !loading && (
        <ul
          ref={suggestionsRef}
          id="suggestions-list"
          className="absolute z-10 w-full mt-1 bg-background border rounded-md shadow-lg max-h-60 overflow-auto"
          role="listbox"
        >
          {suggestions.map((suggestion, index) => (
            <li
              key={suggestion.id}
              id={`suggestion-${suggestion.id}`}
              className={cn(
                "px-4 py-2 cursor-pointer hover:bg-muted text-left truncate",
                selectedIndex === index && "bg-muted"
              )}
              onClick={() => handleSelectSuggestion(suggestion)}
              onMouseEnter={() => setSelectedIndex(index)}
              role="option"
              aria-selected={selectedIndex === index}
            >
              {suggestion.text}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
