"use client";
import { Button } from "@/components/ui/button";
import React, { useState } from "react";
import { DrugsApiResponse, DrugService } from "@/services/drugs";
import { Input } from "@/components/ui/input";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectSeparator, SelectTrigger } from "@/components/ui/select";
import SearchResultItem from "./search-result-item";


const searchFormSchema = z.object({
  country: z.string(),
  name: z.string().trim()
});

export type SearchFormSchema = z.infer<typeof searchFormSchema>;

type CountryOption = {
  value: string;
  label: string;
  flag: string; 
};

const otherOptions: CountryOption[] = [
  { value: "EU", label: "EU", flag: "🇪🇺" },
];
const countryOptions: CountryOption[] = [
  { value: "AT", label: "AT", flag: "🇦🇹" }, // Austria
  { value: "BE", label: "BE", flag: "🇧🇪" }, // Belgium
  { value: "BG", label: "BG", flag: "🇧🇬" }, // Bulgaria
  { value: "CA", label: "CA", flag: "🇨🇦" }, // Canada
  { value: "HR", label: "HR", flag: "🇭🇷" }, // Croatia
  { value: "CY", label: "CY", flag: "🇨🇾" }, // Cyprus
  { value: "CZ", label: "CZ", flag: "🇨🇿" }, // Czech Republic
  { value: "DK", label: "DK", flag: "🇩🇰" }, // Denmark
  { value: "EE", label: "EE", flag: "🇪🇪" }, // Estonia
  { value: "FI", label: "FI", flag: "🇫🇮" }, // Finland
  { value: "FR", label: "FR", flag: "🇫🇷" }, // France
  { value: "GR", label: "GR", flag: "🇬🇷" }, // Greece
  { value: "HU", label: "HU", flag: "🇭🇺" }, // Hungary
  { value: "IE", label: "IE", flag: "🇮🇪" }, // Ireland
  { value: "IT", label: "IT", flag: "🇮🇹" }, // Italy
  { value: "LT", label: "LT", flag: "🇱🇹" }, // Lithuania
  { value: "LV", label: "LV", flag: "🇱🇻" }, // Latvia
  { value: "LU", label: "LU", flag: "🇱🇺" }, // Luxembourg
  { value: "MT", label: "MT", flag: "🇲🇹" }, // Malta
  { value: "NL", label: "NL", flag: "🇳🇱" }, // Netherlands
  { value: "PL", label: "PL", flag: "🇵🇱" }, // Poland
  { value: "PT", label: "PT", flag: "🇵🇹" }, // Portugal
  { value: "RO", label: "RO", flag: "🇷🇴" }, // Romania
  { value: "SK", label: "SK", flag: "🇸🇰" }, // Slovakia
  { value: "SI", label: "SI", flag: "🇸🇮" }, // Slovenia
  { value: "ES", label: "ES", flag: "🇪🇸" }, // Spain
  { value: "SE", label: "SE", flag: "🇸🇪" }, // Sweden
  { value: "UK", label: "UK", flag: "🇬🇧" }, // United Kingdom
  { value: "US", label: "US", flag: "🇺🇸" }, // United States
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

  const FlagWithLabel = ({ flag, label }: { flag: string; label: string }) => (
    <div className="flex items-center gap-2">
      <span className="text-xl">{flag}</span>
      <span>{label}</span>
    </div>
  );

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
              className="flex flex-col xl:flex-row gap-4 mt-4 items-end xl:justify-between "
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
                          <SelectTrigger className="w-full bg-white flex items-center gap-2">
                            {field.value ? (
                              <div className="flex items-center gap-2">
                                <span className="text-xl">
                                  {[...otherOptions, ...countryOptions].find(
                                    (c) => c.value === field.value
                                  )?.flag || "🌐"}
                                </span>
                                <span>
                                  {[...otherOptions, ...countryOptions].find(
                                    (c) => c.value === field.value
                                  )?.label || ""}
                                </span>
                              </div>
                            ) : (
                              <span>Select...</span>
                            )}
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <div className="max-h-[300px] overflow-y-auto">
                            <div className="font-medium text-sm px-2 py-1">Groups</div>
                              {otherOptions.map((country) => (
                                <SelectItem key={country.value} value={country.value}> 
                                  <FlagWithLabel flag={country.flag} label={country.label} />
                                </SelectItem>
                              ))}
                            
                            <SelectSeparator />
                            
                            <div className="font-medium text-sm px-2 py-1">Countries</div>
                            {countryOptions.map((country) => (
                              <SelectItem key={country.value} value={country.value} data-tooltip={country.value} >
                                <FlagWithLabel flag={country.flag} label={country.label} />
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
                          className="h-[40px] bg-white disabled:bg-slate-50" 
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
