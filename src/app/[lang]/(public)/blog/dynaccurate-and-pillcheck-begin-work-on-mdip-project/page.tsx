"use client";
import PostWrapper from "@/components/landing/post-wrapper";

export default function BlogPost1() {

  return (
    <>
      <section className="my-8 p-6 w-full bg-white/85 shadow-md items-center">
        <PostWrapper>
          <h2 className="text-xl md:text-2xl lg:text-2xl text-sky-500 font-semibold mt-2 mb-4">
            Dynaccurate and Pillcheck begin work on MDIP project
          </h2>
          <h3 className="text-md md:text-lg lg:text-lg text-sky-500 font-semibold mt-2 mb-4">
            MDIP: Medications Data Interoperability Project
          </h3>
          <img
            src="/assets/blog/pills.jpg"
            alt="pills"
            width={600}
            className="my-4"
          />
          <div className="space-y-2">
              <p className="section-p">
                The Medications Data Interoperability Project (MDIP) intends to provide a &lsquo;single 
                source of truth&rsquo; for medications data internationally by using a future-proof data 
                architecture incorporating AI, ontologies and blockchain, enriched by pharmacogenomic data, 
                to improve patient safety globally.
              </p>
              <p className="section-p">
                Medications data is vital to patient safety and public health costs reduction yet few 
                countries have comprehensive open access databases at reasonable cost. MDIP will show 
                the relative simplicity and low cost of linking related medications across jurisdictions 
                by using new technologies (ontology management using AI and blockchain for provenance). 
                This NGI Sargasso project will create an open access website that links official medications 
                data across EU, Canada and UK with pharmacogenomic (PGx) “flags”.
              </p>

            <ul className="list-disc pl-5 text-sm md:text-base text-justify text-gray-700 ml-8">
              <li>
                Partners: <a href="https://www.dynaccurate.com/" target="_blank" rel="noopener noreferrer" className="text-sky-500 underline">
                  Dynaccurate SARL (Luxembourg)
                  </a> and <a href="https://www.pillcheck.ca/" target="_blank" rel="noopener noreferrer" className="text-sky-500 underline">Pillcheck Inc</a> (Canada).
              </li>
              <li>Duration: 9 months.</li>
            </ul>

          </div>
        </PostWrapper>
      </section>
    </>
  );
}
