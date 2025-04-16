"use client";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { PageTitle } from "@/components/ui/custom-texts";
import SelectHookForm, {
  selectOptionZodSchema,
} from "@/components/ui/controlled-select";
import { useForm } from "react-hook-form";
import Input from "@/components/ui/label-error-input";
import TextInput from "@/components/ui/text-input";
import DocumentUpload from "@/components/ui/doc-upload";
import { Button } from "@/components/ui/button";
import { CatalogService } from "@/services/create-drug-catalog";


const createZodSchema = () =>
  z.object({
    name: z.string().trim().min(1, "Required"),
    country: selectOptionZodSchema({
      message: "Required",
    }),
    notes: z.string().optional(),
    isCentralCatalog: z.boolean(),
    version: z.string(),
    file: z.any(), //provisory
  });

type CatalogCreateFormSchema = z.infer<ReturnType<typeof createZodSchema>>;

export default function CreateDrugCatalog() {
  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<CatalogCreateFormSchema>({
    reValidateMode: "onChange",
    resolver: zodResolver(createZodSchema()),
    defaultValues: {
      isCentralCatalog: false,
      country: undefined,
    },
  });

  const countryOptions = [
    { label: "Belgium", value: "Belgium" },
    { label: "Canada", value: "Canada" },
    { label: "England", value: "England" },
    { label: "France", value: "France" },
    { label: "N/A", value: "N/A" },
  ];

  async function createCatalog(formData: CatalogCreateFormSchema) {
    //console.log(formData)
    const result = await CatalogService.create({
      name: formData.name,
      version: formData.version,
      country: formData.country.value,
      notes: formData?.notes,
      isCentralCatalog: formData.isCentralCatalog,
      file: formData.file,
    });
    if (result.status === 201) {
      console.log("Redirect to catalogs page"); //provisory
    }
    console.log(result);
  }

  return (
    <div className="flex w-full justify-center">
      <form onSubmit={handleSubmit(createCatalog)} className="w-full max-w-2xl">
        <PageTitle>Create a drug catalog</PageTitle>
        <div className="flex flex-col gap-2">
          <div className="flex flex-col sm:flex-row gap-x-3">
            <Input
              className="w-full sm:w-3/4"
              helper={errors.name?.message}
              label="Name*"
              {...register("name")}
              defaultValue={""}
            />
            <Input
              className="w-full sm:w-1/4"
              helper={errors.version?.message}
              label="Version"
              {...register("version")}
              defaultValue={""}
            />
            <div className="w-full sm:w-1/4 flex items-center sm:justify-center mb-3 md:mb-0">
              <label className="flex items-center space-x-2 mt-3">
                <input
                  type="checkbox"
                  className="h-5 w-5"
                  {...register("isCentralCatalog")}
                />
                <span className="whitespace-nowrap ml-1">Central Catalog</span>
              </label>
            </div>
          </div>
          <SelectHookForm
            label="Country*"
            helper={errors.country?.message}
            name={"country"}
            control={control}
            options={countryOptions}
            rules={{ required: true }}
          />
          <TextInput label="Notes" {...register("notes")} />
          <DocumentUpload
            onChange={(uploadedFileData) => {
              setValue("file", uploadedFileData);
            }}
            // helper={errors.file?.message}
            fileTypes={{
              "application/json": [".json"],
              "text/csv": [".csv"],
              "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet":
                [".xlsx"],
              "text/plain": [".txt"],
              "application/xml": [".xml"],
              "text/xml": [".xml"],
            }}
            filesText=".json, .csv, .xlsx, .txt, .xml"
          />
          <div className="w-full flex justify-center md:justify-end my-3">
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                className="h-5 w-5"
                {...register("isCentralCatalog")}
              />
              <span className="whitespace-nowrap">Central Catalog</span>
            </label>
          </div>
          <Button
            type="submit"
            className="bg-indigo-700 hover:bg-indigo-700/90 text-white h-9 w-full sm:w-1/4 ml-auto mr-0"
            disabled={isSubmitting}
          >
            Create
          </Button>
        </div>
      </form>
    </div>
  );
}
