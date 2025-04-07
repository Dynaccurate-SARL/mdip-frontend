"use client"
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { PageTitle } from "@/components/ui/custom-texts";
import SelectHookForm, { selectOptionZodSchema } from "@/components/ui/controlled-select";
import { useForm } from "react-hook-form";
import DocumentUpload from "@/components/ui/doc-upload";
import { Button } from "@/components/ui/button";

const uploadZodSchema = () =>
  z.object({
    drug_catalog_1: selectOptionZodSchema({
      message: "Required",
    }),
    drug_catalog_2: selectOptionZodSchema({
      message: "Required",
    }),
    file: z.instanceof(File, { message: "Required" }),
  })
  .refine((data) => {
    return data.drug_catalog_1.value !== data.drug_catalog_2.value;
  }, {
    message: "Catalog 1 and 2 should not have the same value",
    path: ["drug_catalog_2"],
  })

type UploadMappingsFormSchema = z.infer<
  ReturnType<typeof uploadZodSchema>
>;

export default function UploadMappings() {
  const {
    handleSubmit,
    control,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<UploadMappingsFormSchema>({
    reValidateMode: "onChange",
    resolver: zodResolver(uploadZodSchema()),
  });

  const dummyOptions = [
    { label: "Catalog A", value: "Catalog A" },
    { label: "Catalog B", value: "Catalog B" },
    { label: "Catalog C", value: "Catalog C" },
  ]
  //provisory

  async function uploadMapping() {
    console.log('')
    // service will be added when there is a route
  }

  return (
    <div className="flex w-full justify-center">
      <form onSubmit={handleSubmit(uploadMapping)} className="w-full max-w-2xl">
        <PageTitle>Upload mappings</PageTitle>
        <div className="flex flex-col gap-2">
          <SelectHookForm
            label="Catalog 1*"
            helper={errors.drug_catalog_1?.message}
            name={"drug_catalog_1"}
            control={control}
            options={dummyOptions}
            rules={{ required: true }}
          />
          <SelectHookForm
            label="Catalog 2*"
            helper={errors.drug_catalog_2?.message}
            name={"drug_catalog_2"}
            control={control}
            options={dummyOptions}
            rules={{ required: true }}
          />
          <DocumentUpload
            onChange={(uploadedFileData) => {
              setValue("file", uploadedFileData);
            }}
            helper={errors.file?.message}
            fileTypes={{
              "text/csv": [".csv"],
              "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": [".xlsx"],
            }}
            filesText=".csv, .xlsx"
          />
          <Button
            type="submit"
            className="bg-indigo-700 hover:bg-indigo-700/90 text-white h-9 w-full sm:w-1/4 mt-5 ml-auto mr-0"
            disabled={isSubmitting}
          >
            Submit
          </Button>
        </div>

      </form>
    </div>
  );
}