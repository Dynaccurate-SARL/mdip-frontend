"use client";

import type React from "react";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import DropFileInput from "@/components/ui/drop-file-input";
import { useQuery } from "@tanstack/react-query";
import { CentralCatalogStats, DashboardService } from "@/services/dashboard";
import { CatalogService, CountryType } from "@/services/catalogs";

const formSchema = z.object({
  catalogName: z.string().trim().min(1, "Name is required"),
  catalogVersion: z.string().trim().min(1, "Version is required"),
  country: z.string().min(1, { message: "You must select a repository type" }),
  notes: z.string().optional(),
  file: z.instanceof(File, { message: "File is required" }),
  isCentral: z.boolean().optional(),
});

type FormValues = z.infer<typeof formSchema>;

const otherOptions: { value: CountryType; label: string }[] = [
  { value: "XX", label: "Central" },
  { value: "EU", label: "European Union" },
];
const countryOptions: { value: CountryType; label: string }[] = [
  { value: "AT", label: "Austria" },
  { value: "BE", label: "Belgium" },
  { value: "BG", label: "Bulgaria" },
  { value: "CA", label: "Canada" },
  { value: "HR", label: "Croatia" },
  { value: "CY", label: "Cyprus" },
  { value: "CZ", label: "Czech Republic" },
  { value: "DK", label: "Denmark" },
  { value: "EE", label: "Estonia" },
  { value: "FI", label: "Finland" },
  { value: "FR", label: "France" },
  { value: "GR", label: "Greece" },
  { value: "HU", label: "Hungary" },
  { value: "IE", label: "Ireland" },
  { value: "IT", label: "Italy" },
  { value: "LT", label: "Lithuania" },
  { value: "LV", label: "Latvia" },
  { value: "LU", label: "Luxembourg" },
  { value: "MT", label: "Malta" },
  { value: "NL", label: "Netherlands" },
  { value: "PL", label: "Poland" },
  { value: "PT", label: "Portugal" },
  { value: "RO", label: "Romania" },
  { value: "SK", label: "Slovakia" },
  { value: "SI", label: "Slovenia" },
  { value: "ES", label: "Spain" },
  { value: "SE", label: "Sweden" },
  { value: "UK", label: "United Kingdom" },
  { value: "US", label: "United States" },
];

const acceptFiles = ".json,.csv,.xlsx,.xls,.txt,.xml,.zip";

export default function UploadMappingsForm() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      catalogName: "",
      catalogVersion: "",
      country: "",
      notes: "",
      file: {} as File,
      isCentral: searchParams.get("isCentral") === "yes" ? true : false,
    },
  });

  const { data: statsData, isLoading } = useQuery({
    queryKey: ["/admin/stats?kind=central"],
    queryFn: DashboardService.centralCatalogStats,
    staleTime: 0,
    initialData: { central_catalog: { status: null } } as CentralCatalogStats,
  });

  async function onSubmit(data: FormValues) {
    const result = await CatalogService.create(data);
    if (result.ok) {
      toast.success("Catalog has been created");
      router.push("/admin");
      return;
    }
    const json = await result.json<{ detail: string }>();
    toast.error(json.detail);
  }

  if (isLoading) return <></>;

  return (
    <main className="w-full max-w-4xl mx-auto">
      <h1 className="text-2xl font-medium text-indigo-800 mb-6 text-center">
        Create catalog
      </h1>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div className="flex w-full space-x-4">
            <FormField
              control={form.control}
              name="catalogName"
              render={({ field }) => (
                <FormItem className="space-y-1 w-3/4">
                  <FormLabel className="gap-1">
                    Name<span className="text-red-500">*</span>
                  </FormLabel>
                  <FormControl>
                    <Input placeholder="" className="bg-white" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="catalogVersion"
              render={({ field }) => (
                <FormItem className="space-y-1 w-1/4">
                  <FormLabel className="gap-1">
                    Version<span className="text-red-500">*</span>
                  </FormLabel>
                  <FormControl>
                    <Input placeholder="" className="bg-white" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="country"
            render={({ field }) => (
              <FormItem className="space-y-1">
                <FormLabel className="gap-1">
                  Country<span className="text-red-500">*</span>
                </FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger className="w-full bg-white">
                      <SelectValue placeholder="Select..." />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {otherOptions.map((country) => (
                      <SelectItem key={country.value} value={country.value}>
                        {country.label}
                      </SelectItem>
                    ))}
                    <SelectSeparator />
                    {countryOptions.map((country) => (
                      <SelectItem key={country.value} value={country.value}>
                        {country.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="file"
            //eslint-disable-next-line @typescript-eslint/no-unused-vars
            render={({ field: { onChange, value, ...rest } }) => (
              <FormItem className="space-y-1">
                <FormLabel className="gap-1">
                  Catalog File<span className="text-red-500">*</span>
                </FormLabel>
                <FormControl>
                  <div className="bg-white rounded-md">
                    <DropFileInput
                      accept={acceptFiles}
                      formError={!!form.formState.errors.file}
                      onChange={onChange}
                      onInvalidFile={() =>
                        toast.error(
                          "Invalid file type. Please upload a valid file."
                        )
                      }
                      {...rest}
                    />
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="notes"
            render={({ field }) => (
              <FormItem className="space-y-1">
                <FormLabel className="gap-1">Notes</FormLabel>
                <FormControl>
                  <Textarea
                    className="w-full bg-white"
                    placeholder=""
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="isCentral"
            render={({ field }) => (
              <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4 shadow bg-white">
                <FormControl>
                  <Checkbox
                    checked={field.value}
                    onCheckedChange={field.onChange}
                    disabled={
                      !!searchParams.get("isCentral") ||
                      !!statsData.central_catalog.status
                    }
                  />
                </FormControl>
                <div className="space-y-1 leading-none">
                  <FormLabel>Mark this catalog as central</FormLabel>
                  <FormDescription>
                    Note: Only one catalog can be marked as central. Once
                    selected, this option will no longer be available.
                  </FormDescription>
                </div>
              </FormItem>
            )}
          />

          <div className="flex justify-end">
            <Button
              type="submit"
              variant="defaultIndigo"
              className="w-full sm:w-1/4 ml-auto mr-0"
            >
              {form.formState.isSubmitting ? "Submitting..." : "Submit"}
            </Button>
          </div>
        </form>
      </Form>
    </main>
  );
}
