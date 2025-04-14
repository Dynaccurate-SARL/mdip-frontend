"use client"
import { Button } from "@/components/ui/button";
import { CollapsibleCard } from "@/components/ui/collapsible-card";
import { PageTitle } from "@/components/ui/custom-texts";
import Input from "@/components/ui/label-error-input";
import Image from "next/image"
import ireland from "@assets/ireland.png"
import uk from "@assets/uk.png"


export default function MedicationSearch() {

  const dummyData = [
    {
      id: 1,
      code: "G04BD15",
      description: "Description for Medication A",
    },
    {
      id: 2,
      code: "G04BD15",
      description: "Description for Medication B",
    },
    {
      id: 3,
      code: "G04BD15",
      description: "Description for Medication C",
    },
    {
      id: 4,
      code: "G04BD15",
      description: "Description for Medication D",
    },
    {
      id: 5,
      code: "G04BD15",
      description: "Description for Medication E",
    },
    {
      id: 6,
      code: "G04BD15",
      description: "Description for Medication F",
    },
  ]

  const countriesFakeResponse = [
    {
      value: "Ireland",
      label: "Ireland",
    },
    {
      value: "United Kingdom",
      label: "United Kingdom",
    },
  ]

  const flags = [
    {
      value: uk,
      label: "United Kingdom",
    },
    {
      value: ireland,
      label: "Ireland",
    },
  ]

  return (
    <div className="flex w-full justify-center">

      <div className="w-full max-w-8xl">
        <PageTitle>Medication Search</PageTitle>

        <div className="flex flex-col gap-y-4">
          <div className="flex w-2/3 gap-x-2">
              <Input
                placeholder="Search for a medication"
              />
              <Button size="sm" className="bg-indigo-700 hover:bg-indigo-700/90 text-white h-10">
                Search
              </Button>
          </div>

          {countriesFakeResponse.map(country => {
            const flag = flags.find(f => f.label === country.label);
            return (
              <CollapsibleCard
                key={country.label} 
                data={dummyData}
                title={country.label}
                flag={        
                  <Image
                    src={flag?.value || ""}
                    alt={country.label}
                    className="w-auto h-auto max-w-full max-h-full object-contain"
                  />
                }
                className="w-2/3"
              />
            );
          })}


        </div>
      </div>

    </div>
  );
}