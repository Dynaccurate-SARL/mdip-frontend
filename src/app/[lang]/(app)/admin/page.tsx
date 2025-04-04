import Link from "next/link";
import { LibraryBig, Network } from "lucide-react";

export default function AdminPage() {
  const buttonsStyle =
    "w-[200px] h-[200px] flex flex-col justify-center items-center p-4 shadow-md border-1 rounded-lg bg-white";
  return (
    <>
      <div className="h-full w-full overflow-hidden">
        <div className="w-full flex border-1 p-4 rounded-lg shadow-md  bg-white">
          Hello, admin!
        </div>

        <div className="w-full flex flex-wrap gap-4 mt-4">
          <Link href="/admin/create-drug-catalog">
            <div className={buttonsStyle}>
              <LibraryBig
                className="m-2"
                size={120}
                opacity={0.7}
                strokeWidth={1}
              />
              <div>Create drug catalog</div>
            </div>
          </Link>

          <Link href="/admin/upload-mappings">
            <div className={buttonsStyle}>
              <Network
                className="m-2"
                size={120}
                opacity={0.7}
                strokeWidth={1}
              />
              <div>Upload mappings</div>
            </div>
          </Link>
        </div>
      </div>
    </>
  );
}
