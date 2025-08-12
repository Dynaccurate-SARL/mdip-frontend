import type { Metadata } from "next";
import { MedicationSearchForm } from "./search-form";

export function generateMetadata(): Metadata {
  return {
    title: "Medication Search | MDIP",
    description:
      "Find international equivalents by searching for a medication.",
  };
}

export default function MedicationSearchPage() {
  return (
    <>
      <MedicationSearchForm />
    </>
  );
}
