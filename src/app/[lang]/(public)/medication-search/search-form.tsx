"use client";

import { Button } from "@/components/ui/button";
import React, { useState } from "react";
import SearchResultItem from "./search-result-item";
import { DrugsApiResponse, DrugService } from "@/services/drugs";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import Flag from "react-world-flags";
import Link from "next/link";

const countries = [
  "AT",
  "BE",
  "BG",
  "CA",
  "CY",
  "CZ",
  "DK",
  "EE",
  "ES",
  "EU",
  "FI",
  "FR",
  "GR",
  "HR",
  "HU",
  "IE",
  "IT",
  "LT",
  "LU",
  "LV",
  "MT",
  "NL",
  "PL",
  "PT",
  "RO",
  "SE",
  "SI",
  "SK",
  "UK",
  "US",
] as const;

const searchFormSchema = z.object({
  country: z.enum(countries, { required_error: "Country is required" }),
  medication: z
    .string()
    .trim()
    .min(3, { message: "Must be at least 3 characters long" }),
});
type searchFormType = z.infer<typeof searchFormSchema>;

export function MedicationSearchForm() {
  const [searchResults, setSearchResults] = useState<{
    country: (typeof countries)[number];
    results: DrugsApiResponse[];
  }>({ country: "EU", results: [] });
  const [loading, setLoading] = useState(false);

  const form = useForm<searchFormType>({
    resolver: zodResolver(searchFormSchema),
    defaultValues: {
      country: "EU",
      medication: "",
    },
  });

  async function onSubmit(data: searchFormType) {
    setLoading(true);
    const results = await DrugService.getDrugsByCountry(
      data.country,
      data.medication
    );
    setSearchResults({ country: data.country, results });
    setLoading(false);
  }

  return (
    <section className="container pt-12 my-auto ">
      <div className="flex w-full lg:w-3/4 mx-auto text-center flex-col justify-center space-y-8 px-4 md:px-6">
        <div className="flex flex-col items-center gap-y-4">
          <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none text-indigo-800">
            Medication Search
          </h1>
          <p className="w-full text-muted-foreground md:text-xl text-justify italic px-8">
            Please search using the name of your medication as it is on the
            package (i.e. retail name). If you wish to search by active
            substance, you can visit the website of{" "}
            <Link
              href={"https://www.pillcheck.ca/medications/"}
              target="_blank"
              className="underline text-blue-500"
            >
              Pillcheck
            </Link>{" "}
            which provides a database of that type.
          </p>
        </div>

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="flex flex-col sm:flex-row items-start w-full sm:h-28 gap-3 "
          >
            <FormField
              control={form.control}
              name="country"
              render={({ field }) => (
                <FormItem className="w-full sm:w-1/2">
                  <FormLabel>Country</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger className="w-full bg-white">
                        <SelectValue placeholder="" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {countries.map((country) => (
                        <SelectItem key={country} value={country}>
                          <Flag
                            code={country === "UK" ? "GB" : country}
                            width={25}
                            className="rounded-xs"
                          />
                          {country}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage className="h-5" />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="medication"
              render={({ field }) => (
                <FormItem className="w-full">
                  <FormLabel>Medication</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Enter medication name or code"
                      className="bg-white"
                      {...field}
                    />
                  </FormControl>

                  <FormMessage className="h-5" />
                </FormItem>
              )}
            />

            <Button variant="defaultIndigo" type="submit" className="mt-[22px]">
              Submit
            </Button>
          </form>
        </Form>

        {loading && (
          <div className="flex justify-center items-center py-8">
            <span className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-indigo-800 mr-3"></span>
            <span className="text-indigo-800 font-medium">
              Searching for equivalents...
            </span>
          </div>
        )}
      </div>

      {searchResults.results.length > 0 && (
        <div className="w-full lg:w-3/4 mx-auto space-y-5 py-12">
          {searchResults.results.map((item) => (
            <SearchResultItem
              country={searchResults.country}
              key={item.drug_id}
              id={item.drug_id}
              drug_name={item.drug_name}
              drug_code={item.drug_code}
            />
          ))}
        </div>
      )}

      <div className="flex w-full lg:w-3/4 mx-auto text-center flex-col justify-center space-y-8 px-4 md:px-6">
        <p className="w-full text-muted-foreground text-sm text-justify">
          This service is given for information purposes only.{" "}
          <strong className="font-bold">
            Please do not make any changes in your medical routine based on this
            database
          </strong>
          .{" "}
          <span className="underline">
            All queries regarding your medications should be addressed by a
            medical professional
          </span>
          . Also, even if your medication does have a pharmacogenomic flag, this
          does not mean that you are suffering from any pharmacogenomic effect.
          Only a pharmacogenomic test can establish if you have such a
          vulnerability. The database contains data for the EU (not including
          Germany, Greece or Cyprus due as these regulators do not provide
          access to complete datasets), US, Canada and the UK.
        </p>
      </div>
    </section>
  );
}
