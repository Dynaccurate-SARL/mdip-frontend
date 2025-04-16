"use client"
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { PageTitle } from "@/components/ui/custom-texts";
import SelectHookForm, { selectOptionZodSchema } from "@/components/ui/controlled-select";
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

type CatalogCreateFormSchema = z.infer<
  ReturnType<typeof createZodSchema>
>;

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
    { label: "Afghanistan", value: "AF" },
    { label: "Albania", value: "AL" },
    { label: "Algeria", value: "DZ" },
    { label: "Andorra", value: "AD" },
    { label: "Angola", value: "AO" },
    { label: "Argentina", value: "AR" },
    { label: "Armenia", value: "AM" },
    { label: "Australia", value: "AU" },
    { label: "Austria", value: "AT" },
    { label: "Azerbaijan", value: "AZ" },
    { label: "Bahrain", value: "BH" },
    { label: "Bangladesh", value: "BD" },
    { label: "Belarus", value: "BY" },
    { label: "Belgium", value: "BE" },
    { label: "Belize", value: "BZ" },
    { label: "Benin", value: "BJ" },
    { label: "Bolivia", value: "BO" },
    { label: "Bosnia and Herzegovina", value: "BA" },
    { label: "Brazil", value: "BR" },
    { label: "Bulgaria", value: "BG" },
    { label: "Canada", value: "CA" },
    { label: "Chile", value: "CL" },
    { label: "China", value: "CN" },
    { label: "Colombia", value: "CO" },
    { label: "Croatia", value: "HR" },
    { label: "Cuba", value: "CU" },
    { label: "Cyprus", value: "CY" },
    { label: "Czech Republic", value: "CZ" },
    { label: "Denmark", value: "DK" },
    { label: "Egypt", value: "EG" },
    { label: "Estonia", value: "EE" },
    { label: "Finland", value: "FI" },
    { label: "France", value: "FR" },
    { label: "Germany", value: "DE" },
    { label: "Greece", value: "GR" },
    { label: "Hungary", value: "HU" },
    { label: "Iceland", value: "IS" },
    { label: "India", value: "IN" },
    { label: "Indonesia", value: "ID" },
    { label: "Iran", value: "IR" },
    { label: "Iraq", value: "IQ" },
    { label: "Ireland", value: "IE" },
    { label: "Israel", value: "IL" },
    { label: "Italy", value: "IT" },
    { label: "Japan", value: "JP" },
    { label: "Jordan", value: "JO" },
    { label: "Kazakhstan", value: "KZ" },
    { label: "Kenya", value: "KE" },
    { label: "Kuwait", value: "KW" },
    { label: "Latvia", value: "LV" },
    { label: "Lebanon", value: "LB" },
    { label: "Libya", value: "LY" },
    { label: "Lithuania", value: "LT" },
    { label: "Luxembourg", value: "LU" },
    { label: "Madagascar", value: "MG" },
    { label: "Malaysia", value: "MY" },
    { label: "Mexico", value: "MX" },
    { label: "Monaco", value: "MC" },
    { label: "Morocco", value: "MA" },
    { label: "Netherlands", value: "NL" },
    { label: "New Zealand", value: "NZ" },
    { label: "Nigeria", value: "NG" },
    { label: "North Korea", value: "KP" },
    { label: "Norway", value: "NO" },
    { label: "Oman", value: "OM" },
    { label: "Pakistan", value: "PK" },
    { label: "Panama", value: "PA" },
    { label: "Peru", value: "PE" },
    { label: "Philippines", value: "PH" },
    { label: "Poland", value: "PL" },
    { label: "Portugal", value: "PT" },
    { label: "Qatar", value: "QA" },
    { label: "Romania", value: "RO" },
    { label: "Russia", value: "RU" },
    { label: "Saudi Arabia", value: "SA" },
    { label: "Senegal", value: "SN" },
    { label: "Serbia", value: "RS" },
    { label: "Singapore", value: "SG" },
    { label: "Slovakia", value: "SK" },
    { label: "Slovenia", value: "SI" },
    { label: "South Africa", value: "ZA" },
    { label: "South Korea", value: "KR" },
    { label: "Spain", value: "ES" },
    { label: "Sweden", value: "SE" },
    { label: "Switzerland", value: "CH" },
    { label: "Thailand", value: "TH" },
    { label: "Tunisia", value: "TN" },
    { label: "Turkey", value: "TR" },
    { label: "Ukraine", value: "UA" },
    { label: "United Arab Emirates", value: "AE" },
    { label: "United Kingdom", value: "GB" },
    { label: "United States", value: "US" },
    { label: "Uruguay", value: "UY" },
    { label: "Venezuela", value: "VE" },
    { label: "Vietnam", value: "VN" },
    { label: "Yemen", value: "YE" },
    { label: "Zimbabwe", value: "ZW" },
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

          </div>
          <SelectHookForm
            label="Country*"
            helper={errors.country?.message}
            name={"country"}
            control={control}
            options={countryOptions}
            rules={{ required: true }}
          />
          <TextInput
            label="Notes"
            {...register("notes")}
          />
          <DocumentUpload
            onChange={(uploadedFileData) => {
              setValue("file", uploadedFileData);
            }}
            // helper={errors.file?.message}
            fileTypes={{
              "application/json": [".json"],
              "text/csv": [".csv"],
              "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": [".xlsx"],
              "text/plain": [".txt"],
              "application/xml": [".xml"],
              "text/xml": [".xml"] 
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