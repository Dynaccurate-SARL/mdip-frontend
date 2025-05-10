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
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useQuery } from "@tanstack/react-query";
import { Input } from "@/components/ui/input";
import { useRouter } from "next/navigation";
import { MappingService } from "@/services/mapping";
import { CatalogToAlert, CentralCatalogAlert } from "./catalog-alert";
import { toast } from "sonner";
import DropFileInput from "@/components/ui/drop-file-input";
import { cn } from "@/lib/utils";
import { CatalogService } from "@/services/catalogs";

const formSchema = z.object({
  catalogTo: z.string().min(1, { message: "You must select a catalog" }),
  file: z.instanceof(File, { message: "File is required" }),
});

type FormValues = z.infer<typeof formSchema>;

function catalogLabel(catalog: {
  name: string;
  version: string;
  country: string;
}) {
  return `${catalog.name} - ${catalog.version} (${catalog.country})`;
}

export default function UploadMappingsForm() {
  const router = useRouter();
  const { data, isLoading } = useQuery({
    queryKey: ["/p/catalogs"],
    queryFn: CatalogService.selectOptions,
  });

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      catalogTo: "",
    },
  });

  async function onSubmit(data: FormValues) {
    toast.success("Catalog mapping has been created");
    const result = await MappingService.create(data);
    if (result) {
      router.push("/admin");
    }
  }

  if (isLoading) return <></>;

  const hasCatalogs = data?.catalogs && data?.catalogs.length > 0;

  return (
    <main className="w-full max-w-4xl mx-auto">
      <h1 className="text-2xl font-medium text-indigo-800 mb-6 text-center">
        Upload mappings
      </h1>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          {!data?.central && <CentralCatalogAlert />}
          {!hasCatalogs && <CatalogToAlert />}

          <FormItem className="space-y-1">
            <FormLabel>Central catalog</FormLabel>
            <FormControl>
              <Input
                disabled
                className={cn(
                  "disabled:bg-white",
                  data?.central && "disabled:opacity-100"
                )}
                value={data?.central && catalogLabel(data.central)}
              />
            </FormControl>
            <FormMessage />
          </FormItem>

          <FormField
            control={form.control}
            name="catalogTo"
            render={({ field }) => (
              <FormItem className="space-y-1">
                <FormLabel className="gap-1">
                  Catalog to<span className="text-red-500">*</span>
                </FormLabel>
                <Select
                  onValueChange={field.onChange}
                  value={field.value}
                  disabled={!data?.catalogs.length || !data?.central}
                >
                  <FormControl>
                    <SelectTrigger className="w-full bg-white">
                      <SelectValue placeholder="Select..." />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {data?.catalogs.map((catalog) => (
                      <SelectItem key={catalog.id} value={catalog.id}>
                        {catalogLabel(catalog)}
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
            disabled={!data?.catalogs.length || !data?.central}
            //eslint-disable-next-line @typescript-eslint/no-unused-vars
            render={({ field: { onChange, value, ...rest } }) => (
              <FormItem className="space-y-1">
                <FormLabel className="gap-1">
                  Mapping File<span className="text-red-500">*</span>
                </FormLabel>
                <FormControl>
                  <div className="bg-white rounded-md">
                    <DropFileInput
                      accept=".csv"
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

          <div className="flex justify-end">
            <Button
              type="submit"
              variant="defaultIndigo"
              className="w-full sm:w-1/4 ml-auto mr-0"
              disabled={
                !data ||
                !data.central ||
                !data.catalogs.length ||
                form.formState.isSubmitting
              }
            >
              {form.formState.isSubmitting ? "Submitting..." : "Submit"}
            </Button>
          </div>
        </form>
      </Form>
    </main>
  );
}
