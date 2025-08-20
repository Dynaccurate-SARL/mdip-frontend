"use client";
import { Button } from "@/components/ui/button";
import React, { CSSProperties, useState } from "react";
import { DrugsApiResponse, DrugService } from "@/services/drugs";
import { Input } from "@/components/ui/input";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger } from "@/components/ui/select";
import SearchResultItem from "./search-result-item";
import Flag from "react-world-flags";
import { JSX } from "react/jsx-runtime";


const searchFormSchema = z.object({
  country: z.string(),
  name: z.string().trim()
});

export type SearchFormSchema = z.infer<typeof searchFormSchema>;

interface CountryOption {
  value: string;
  flag: JSX.Element;
}

const flagStyle: CSSProperties = { 
  width: '20px', 
  height: '15px', 
  objectFit: 'cover' as const 
};

const countryOptions: CountryOption[] = [
  { 
    value: "EU", 
    flag: <Flag code="EU" style={flagStyle} /> 
  },
  { 
    value: "AT", 
    flag: <Flag code="AUT" style={flagStyle} /> 
  },
  { 
    value: "BE", 
    flag: <Flag code="BEL" style={flagStyle} /> 
  },
  { 
    value: "BG", 
    flag: <Flag code="BGR" style={flagStyle} /> 
  },
  { 
    value: "CA", 
    flag: <Flag code="CAN" style={flagStyle} /> 
  },
  { 
    value: "HR", 
    flag: <Flag code="HRV" style={flagStyle} /> 
  },
  { 
    value: "CY", 
    flag: <Flag code="CYP" style={flagStyle} /> 
  },
  { 
    value: "CZ", 
    flag: <Flag code="CZE" style={flagStyle} /> 
  },
  { 
    value: "DK", 
    flag: <Flag code="DNK" style={flagStyle} /> 
  },
  { 
    value: "EE", 
    flag: <Flag code="EST" style={flagStyle} /> 
  },
  { 
    value: "FI", 
    flag: <Flag code="FIN" style={flagStyle} /> 
  },
  { 
    value: "FR", 
    flag: <Flag code="FRA" style={flagStyle} /> 
  },
  { 
    value: "GR", 
    flag: <Flag code="GRC" style={flagStyle} /> 
  },
  { 
    value: "HU", 
    flag: <Flag code="HUN" style={flagStyle} /> 
  },
  { 
    value: "IE", 
    flag: <Flag code="IRL" style={flagStyle} /> 
  },
  { 
    value: "IT", 
    flag: <Flag code="ITA" style={flagStyle} /> 
  },
  { 
    value: "LT", 
    flag: <Flag code="LTU" style={flagStyle} /> 
  },
  { 
    value: "LV", 
    flag: <Flag code="LVA" style={flagStyle} /> 
  },
  { 
    value: "LU", 
    flag: <Flag code="LUX" style={flagStyle} /> 
  },
  { 
    value: "MT", 
    flag: <Flag code="MLT" style={flagStyle} /> 
  },
  { 
    value: "NL", 
    flag: <Flag code="NLD" style={flagStyle} /> 
  },
  { 
    value: "PL", 
    flag: <Flag code="POL" style={flagStyle} /> 
  },
  { 
    value: "PT", 
    flag: <Flag code="PRT" style={flagStyle} /> 
  },
  { 
    value: "RO", 
    flag: <Flag code="ROU" style={flagStyle} /> 
  },
  { 
    value: "SK", 
    flag: <Flag code="SVK" style={flagStyle} /> 
  },
  { 
    value: "SI", 
    flag: <Flag code="SVN" style={flagStyle} /> 
  },
  { 
    value: "ES", 
    flag: <Flag code="ESP" style={flagStyle} /> 
  },
  { 
    value: "SE", 
    flag: <Flag code="SWE" style={flagStyle} /> 
  },
  { 
    value: "UK", 
    flag: <Flag code="GBR" style={flagStyle} /> 
  },
  { 
    value: "US", 
    flag: <Flag code="USA" style={flagStyle} /> 
  }
];

export function MedicationSearchForm() {
  const [hasCountrySelected, setHasCountrySelected] = useState(false);
  const [searchResults, setSearchResults] = useState<DrugsApiResponse[] | "">("");
  const [countrySearch, setCountrySearch] = useState<string | "">("");

  const form = useForm<SearchFormSchema>({
    resolver: zodResolver(searchFormSchema),
    defaultValues: {
      country: "",
      name: ""
    },
  });

  const nameValue = form.watch("name");
  const hasMin3Letters = nameValue.length >= 3;

  async function searchMedication(formData: SearchFormSchema) {
    const result1 = await DrugService.getDrugByCountry(formData);
    setCountrySearch(formData.country)
    if (result1.length > 0) {
      setSearchResults(result1)
    } else {
      setSearchResults([])
    }
  }

  return (
    <>
      <section className="w-full py-12 my-[30px] space-y-12">
        <div className="flex w-10/12 md:w-2/3 mx-auto text-center flex-col justify-center space-y-4 px-4 md:px-6">
          <div className="flex flex-col items-center gap-y-2">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tighter text-indigo-800">
              Medication Search
            </h1>
            <p className="text-md max-w-[600px] text-muted-foreground">
              Select your country and enter your medication&nbsp;name
            </p>
          </div>
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(searchMedication)}
              className="flex flex-col xl:flex-row gap-4 mt-4 items-end xl:justify-between"
            >
              <div className="w-full xl:w-[30%]">
                <FormField
                  control={form.control}
                  name="country"
                  render={({ field }) => (
                    <FormItem className="flex flex-col gap-2">
                      <FormLabel className="text-muted-foreground whitespace-nowrap">
                        Country
                      </FormLabel>
                      <Select 
                        onValueChange={(value) => {
                          field.onChange(value); 
                          setHasCountrySelected(!!value); 
                        }}  
                        value={field.value}
                      >
                        <FormControl>
                          <SelectTrigger className="w-full bg-white border-slate-300 flex items-center gap-2">
                            {field.value ? (
                              <div className="flex items-center gap-2">
                                <span className="text-xl">
                                  {[...countryOptions].find(
                                    (c) => c.value === field.value
                                  )?.flag || "🌐"}
                                </span>
                                <span>
                                  {[...countryOptions].find(
                                    (c) => c.value === field.value
                                  )?.value || ""}
                                </span>
                              </div>
                            ) : (
                              <span>Select...</span>
                            )}
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <div className="max-h-[300px] overflow-y-auto">
                            <div className="font-medium text-sm px-2 py-1">Countries</div>
                            {countryOptions.map((country) => (
                              <SelectItem key={country.value} value={country.value} data-tooltip={country.value} >
                                <span>{country.flag}</span> {country.value}
                              </SelectItem>
                            ))}
                          </div>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="w-full xl:w-[55%]">
                <FormField
                  control={form.control}
                  name="name"
                  disabled={!hasCountrySelected}
                  render={({ field }) => (
                    <FormItem className="flex flex-col text-sm h-full">
                      <FormLabel className="text-muted-foreground ">
                        Name
                      </FormLabel>
                      <FormControl>
                        <Input 
                          className="h-[40px] bg-white disabled:bg-slate-50 border-slate-300" 
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <Button
                variant="defaultIndigo"
                type="submit"
                className="mt-3 w-1/2 md:w-1/4 xl:w-[15%]"
                disabled={!hasMin3Letters}
              >
                Search
              </Button>
            </form>
          </Form>
          <div className="w-full mx-auto space-y-5 mt-8">
            {Array.isArray(searchResults) && searchResults.length > 0 && (
              searchResults.map((item) => (
              <SearchResultItem
                country={countrySearch}
                key={item.drug_id}
                id={item.drug_id}
                drug_name={item.drug_name}
                drug_code={item.drug_code}
              />
            )))}
            {Array.isArray(searchResults) && searchResults.length === 0 && (
              <div className="border rounded-lg p-4 bg-white text-slate-600 text-sm">
                Medication not found
              </div>
            )}
          </div>
        </div>

      </section>
    </>
  );
}
