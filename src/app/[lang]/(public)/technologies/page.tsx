import type { Metadata } from "next";
import { BookCheck, Boxes, DatabaseZap, Share2, Webhook } from "lucide-react";

export function generateMetadata(): Metadata {
  return {
    title: "Technologies | MDID",
    description: "Technologies used in the MDIP project.",
  };
}

export default function TechnologiesPage() {
  const itemOuterStyle = "p-2 md:p-4 w-full md:max-w-1/2 lg:max-w-1/3";
  const itemInnerStyle = "h-full border rounded-md p-4 bg-white"; //better than using gap in a flex-wrap div

  return (
    <>
      <section className="my-8 p-6 w-full bg-white/85 shadow-md items-center">
        <div className="container">
          <div>
            <h2 className="text-xl md:text-2xl lg:text-2xl text-sky-500 font-semibold mt-2 mb-4">
              Technologies
            </h2>
            <div className="space-y-2">
              <p className="section-p">
                The NGI Sargasso Programme is focussed on accelerating the
                development of human-centric and trustworthy internet solutions
                that embody openness, inclusivity, and sustainability.
                Consequently, the programme focusses on the following thematic
                areas:
              </p>

              <ul className="list-disc pl-5 text-sm md:text-base text-justify text-gray-700 ml-8">
                <li>Trust</li>
                <li>Data sovereignty</li>
                <li>Digital identity</li>
                <li>Internet architecture &amp; renovation</li>
                <li>Decentralized technology</li>
                <li>Interoperability &amp; standardization</li>
                <li>New internet technology</li>
              </ul>

              <p className="section-p">
                Within the Medications Data Interoperability Project (MDIP), we
                are focussing on the following technology areas:
              </p>

              <ul className="list-decimal ml-8 pl-5 text-sm md:text-base text-justify text-gray-700">
                <li>
                  <span className="font-semibold">Artificial Intelligence</span>{" "}
                  - to assist us in the cleaning and structuring of complex
                  medications data.{" "}
                </li>
                <li>
                  <span className="font-semibold">Blockchain</span> - to
                  establish provenance of data, to ensure that the data
                  presented is completely trustworthy.
                </li>
              </ul>

              <p className="section-p">
                With these technologies, we intend to demonstrate how the NGI
                thematic areas can be delivered with new technology:
              </p>

              <div className="flex flex-wrap w-full">
                <div className={itemOuterStyle}>
                  <div className={itemInnerStyle}>
                    <div className="w-full flex justify-center">
                      <BookCheck size={100} strokeWidth={1} color="#e9baff" />
                    </div>

                    <p className="section-p">
                      <span className="font-semibold">Trust</span> - From where
                      has our data been sourced? Is it trustworthy? We tackle
                      this requirement by:
                    </p>

                    <ul className="list-[lower-alpha] ml-4">
                      <li>
                        <p className="section-p">
                          taking data only from authoritative sources,
                          predominantly Medications Regulators in this project,
                          and
                        </p>
                      </li>
                      <li>
                        <p className="section-p">
                          writing sources to the Blockchain to create immutable
                          records.
                        </p>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className={itemOuterStyle}>
                  <div className={itemInnerStyle}>
                    <div className="w-full flex justify-center">
                      <Webhook size={100} strokeWidth={1} color="#ffe58b" />
                    </div>
                    <p className="section-p">
                      <span className="font-semibold">
                        Internet Architecture and Renovation
                      </span>{" "}
                      - By demonstrating how to take publicly avaialable data,
                      combine and enrich it, and make it available to various
                      users. This includes:
                    </p>
                    <ul className="list-[lower-alpha] ml-4">
                      <li>
                        <p className="section-p">Citizens</p>
                      </li>
                      <li>
                        <p className="section-p">Public authorities</p>
                      </li>
                      <li>
                        <p className="section-p">Researchers and Start Up</p>
                      </li>
                      <li>
                        <p className="section-p">Businesses</p>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className={itemOuterStyle}>
                  <div className={itemInnerStyle}>
                    <div className="w-full flex justify-center">
                      <Share2 size={100} strokeWidth={1} color="#fbaa68" />
                    </div>
                    <p className="section-p">
                      <span className="font-semibold">
                        Decentralised Technology
                      </span>{" "}
                      - In our project, we take existing data from existing
                      databases. We expect that these systems will continue, but
                      can be improved with a higher level system than can
                      combine and integrate these data sets. This is a concept
                      known as ‘federation’, where source data continues to be
                      found in it’s current system, but is aggregated by system
                      above.
                    </p>
                  </div>
                </div>

                <div className={itemOuterStyle}>
                  <div className={itemInnerStyle}>
                    <div className="w-full flex justify-center">
                      <DatabaseZap size={100} strokeWidth={1} color="#1a6aff" />
                    </div>
                    <p className="section-p">
                      <span className="font-semibold">
                        Interoperability and Standardisation
                      </span>{" "}
                      refers to how data (it can also refer to physical objects,
                      such as spare parts) can be introduced and used by other
                      systems. The more specific the data is to one system,
                      typically the more difficult it is to make it
                      interoperable for many systems.
                    </p>
                  </div>
                </div>

                <div className={itemOuterStyle}>
                  <div className={itemInnerStyle}>
                    <div className="w-full flex justify-center">
                      <Boxes size={100} strokeWidth={1} color="#19b5a2" />
                    </div>
                    <p className="section-p">
                      <span className="font-semibold">
                        New Internet Technology
                      </span>{" "}
                      can refer to either completely new technologies, or
                      innovative combinations of existing innovative
                      technologies into a new stack. We are using the latter
                      approach, by combing AI, Blockchain and interoperability
                      approaches into one stack.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
