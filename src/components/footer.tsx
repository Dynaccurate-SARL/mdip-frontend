"use client"
import eu from "@assets/funded-by-european-union.png"
import Image from "next/image";


export default function Footer() {
  return (
    <footer
      className="inset-x-0 bottom-0 bg-white flex justify-center h-fit py-4 border-t-1"
    >
      <div className="flex flex-col md:flex-row items-center justify-center text-center max-w-[90vw] md:max-w-[70vw] lg:max-w-[60vw] gap-4">
        <div className="sm:w-full md:w-1/3 lg:w-1/5">
          <Image src={eu} alt="Funded by the European Union" />
        </div>
        <div className="flex flex-col text-xs text-justify gap-y-1 w-4/5 md:w-1/2 lg:w-4/5 ">
          <p>Horizon Europe - Grant Agreement number 101092887</p>
          <p>
            Funded by the European Union via NGI Sargasso. Views and opinions
            expressed are however those of the author(s) only and do not
            necessarily reflect those of the European Union or European Union&apos;s
            Horizon Europe research and innovation programme. Neither the
            European Union nor the granting authority can be held responsible
            for them.
          </p>
        </div>
      </div>
    </footer>
  );
}
