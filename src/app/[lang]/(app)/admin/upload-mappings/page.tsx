"use client";

import type React from "react";

import { useState } from "react";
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
import { Upload } from "lucide-react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useQuery } from "@tanstack/react-query";
import { CatalogData, getCatalogs } from "@/services/catalogs";
import { Input } from "@/components/ui/input";
import { useRouter } from "next/navigation";
import { createMapping } from "@/services/mapping";
import { CatalogToAlert, CentralCatalogAlert } from "./catalog-alert";
import { toast } from "sonner";

const formSchema = z.object({
  catalogTo: z.string().min(1, { message: "You must select a catalog" }),
  file: z.instanceof(File, { message: "File is required" }),
});

type FormValues = z.infer<typeof formSchema>;

function catalogLabel(catalog: CatalogData) {
  return `${catalog.name} - ${catalog.version} (${catalog.country})`;
}

export default function UploadMappingsForm() {
  const [filePreview, setFilePreview] = useState<string | null>(null);
  const router = useRouter();
  const { data, isLoading } = useQuery({
    queryKey: ["/p/catalogs"],
    queryFn: getCatalogs,
  });

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      catalogTo: "",
    },
  });

  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    onChange: (file: File) => void
  ) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      onChange(file);
      setFilePreview(file.name);
    }
  };

  const handleDrop = (
    e: React.DragEvent<HTMLDivElement>,
    onChange: (file: File) => void
  ) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      onChange(file);
      setFilePreview(file.name);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  async function onSubmit(data: FormValues) {
    toast.success("Catalog mapping has been created");
    const result = await createMapping(data);
    if (result) {
      router.push("/admin");
    }
  }

  if (isLoading) return <></>;

  return (
    <main className="max-w-3xl mx-auto px-4 py-8 shadow-md border-1 rounded-lg bg-white">
      <h1 className="text-2xl font-medium text-indigo-800 mb-6 text-center">
        Upload mappings
      </h1>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          {!data?.central && <CentralCatalogAlert />}
          {!data?.catalogs && <CatalogToAlert />}

          <FormItem className="space-y-2">
            <FormLabel>Central catalog</FormLabel>
            <FormControl>
              <Input
                disabled
                className={data?.central && "disabled:opacity-100"}
                value={data?.central && catalogLabel(data.central)}
              />
            </FormControl>
            <FormMessage />
          </FormItem>

          <FormField
            control={form.control}
            name="catalogTo"
            render={({ field }) => (
              <FormItem className="space-y-2">
                <FormLabel className="gap-1">
                  Catalog to<span className="text-red-500">*</span>
                </FormLabel>
                <Select
                  onValueChange={field.onChange}
                  value={field.value}
                  disabled={!data?.catalogs.length || !data?.central}
                >
                  <FormControl>
                    <SelectTrigger className="w-full  ">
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
              <FormItem className="space-y-2">
                <FormLabel className="gap-1">
                  File<span className="text-red-500">*</span>
                </FormLabel>
                <FormControl>
                  <div
                    className={`border-2 border-dashed ${
                      form.formState.errors.file ? "border-red-500" : ""
                    } rounded-md p-8 flex flex-col items-center justify-center cursor-pointer`}
                    onDrop={(e) => handleDrop(e, onChange)}
                    onDragOver={handleDragOver}
                    onClick={() =>
                      document.getElementById("file-upload")?.click()
                    }
                  >
                    <input
                      id="file-upload"
                      type="file"
                      className="hidden"
                      accept=".csv,.xlsx"
                      onChange={(e) => handleFileChange(e, onChange)}
                      {...rest}
                    />
                    <div className="w-16 h-16 mb-4 text-gray-500 flex items-center justify-center border-2 rounded-md">
                      <Upload className="h-8 w-8" />
                    </div>
                    <p className="text-sm text-gray-700 mb-1">
                      Drag the file here or click to select
                    </p>
                    <p className="text-xs text-gray-500">
                      (accepted types: .csv, .xlsx)
                    </p>
                    {filePreview && (
                      <p className="mt-2 text-sm font-medium text-indigo-800">
                        {filePreview}
                      </p>
                    )}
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
