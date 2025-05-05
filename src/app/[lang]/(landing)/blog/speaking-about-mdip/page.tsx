"use client";
import Image from "next/image";

export default function BlogPost1() {

  return (
    <>
      <section className="flex flex-col gap-y-4 mt-8 p-6 w-full bg-white/85 border shadow-md items-center">
        <div className="flex flex-col container gap-y-8">
          <div>
            <h2 className="text-xl md:text-2xl lg:text-2xl text-sky-500 font-semibold mt-2 mb-4">
              Speaking about MDIP at the Luxembourg European Digital Health Conference 2025 #europeandigitalhealthtechconference
            </h2>

            <img
              src="/assets/blog/conference.jpg"
            />

<div className="prose max-w-none">
            <p>
              The Medications Data Interoperability Project (MDIP) is funded
              project conducted by Dynaccurate and Pillcheck to create a large
              scale database of linked medications sourced from the EU, Canada,
              UK and USA which will flag medications associated with potential
              pharmacogenomic impacts.
            </p>
            <p>
              Our project began in January 2025 and we are already gathering
              medications data from across the target countries in the EU, UK,
              USA and Canada. Behind the scenes we are building up our
              medications database, which will be released here in a
              user-friendly, searchable website. For now, while we build our
              technology, we will be posting updates here for all stakeholders.
              We will also be expanding this website, so feel free to check back
              here regularly.
            </p>
          </div>
  
          </div>
        </div>
      </section>
    </>
  );
}
