import { clog, textNormalize } from "@/lib/utils";
import Link from "next/link";

export default function SearchResultItem(props: {
  id: string;
  country: string;
  drug_name: string;
  drug_code: string;
}) {
  const drug_name = textNormalize(props.drug_name);
  clog(drug_name);

  return (
    <div className="border rounded-lg px-4 py-6 bg-white hover:shadow-md transition-shadow">
      <div className="flex flex-col justify-between gap-2">
        <div className="flex items-center gap-2 mb-1">
          <Link
            target="_blank"
            href={`/medication-search/${props.id}?country=${props.country}`}
            className="font-bold text-sm md:text-lg truncate hover:underline text-blue-500"
            title={drug_name}
          >
            {drug_name}
          </Link>
        </div>
      </div>
    </div>
  );
}
