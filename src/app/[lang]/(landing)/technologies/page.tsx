"use client"
import { PageTitle, Paragraph } from "@/components/ui/custom-texts";
import { PageFC } from "@/components/landing/page-component";
import { BookCheck, Boxes, DatabaseZap, Share2, Webhook } from "lucide-react";

export default function TechnologiesPage() {

  const itemOuterStyle = 'p-2 md:p-4 w-full md:max-w-1/2 lg:max-w-1/3';
  const itemInnerStyle = 'h-full border rounded-md p-4 bg-white'; //better than using gap in a flex-wrap div
  
  return (
    <>
      <PageFC className="items-center">
        <div className="flex flex-col max-w-6xl gap-y-4">
          
          <div className="flex flex-col">
            <PageTitle>Technologies</PageTitle>
            <div className="flex flex-col gap-y-2">

              <Paragraph>
                The NGI Sargasso Programme is focussed on accelerating the development of human-centric 
                and trustworthy internet solutions that embody openness, inclusivity, and sustainability. 
                Consequently, the programme focusses on the following thematic areas: 
              </Paragraph>

              <ul className="list-disc pl-5 text-sm md:text-base text-justify text-gray-700">
                <li>Trust</li>
                <li>Data sovereignty</li>
                <li>Digital identity</li>
                <li>Internet architecture &amp; renovation</li>
                <li>Decentralized technology</li>
                <li>Interoperability &amp; standardization</li>
                <li>New internet technology</li>
              </ul>

              <Paragraph>
                Within the Medications Data Interoperability Project (MDIP), 
                we are focussing on the following technology areas: 
              </Paragraph>

              <ul className="list-decimal pl-5 text-sm md:text-base text-justify text-gray-700">
                <li><span className="font-semibold">Artificial Intelligence</span> - to assist us in the cleaning and structuring of complex medications data. </li>
                <li><span className="font-semibold">Blockchain</span> - to establish provenance of data, to ensure that the data presented is completely trustworthy.</li>
              </ul>

              <Paragraph>
                With these technologies, we intend to demonstrate how the NGI thematic areas can be delivered with new technology:
              </Paragraph>

              <div className="flex flex-wrap w-full">

                <div className={itemOuterStyle}>
                  <div className={itemInnerStyle}>
                    <div className="w-full flex justify-center">
                      <BookCheck size={100} strokeWidth={1} color="#e9baff"/>
                    </div>

                    <Paragraph>
                    <span className="font-semibold">Trust</span> - From where has our data been sourced? Is it trustworthy? We tackle this requirement by:
                    </Paragraph>
            
                    <Paragraph>
                      a) taking data only from authoritative sources, predominantly Medications Regulators in this project, and <br />
                      b) writing sources to the Blockchain to create immutable records.
                    </Paragraph>
                  </div>
                </div>

                <div className={itemOuterStyle}>
                  <div className={itemInnerStyle}>
                    <div className="w-full flex justify-center">
                      <Webhook size={100} strokeWidth={1} color="#ffe58b"/>
                    </div>
                    <Paragraph>
                      <span className="font-semibold">Internet Architecture and Renovation</span> - By demonstrating how to take
                      publicly avaialable data, combine and enrich it, and make it available to various users. This includes:
                    </Paragraph>
                    <Paragraph>
                      a) Citizens <br />
                      b) Public authorities <br />
                      c) Researchers and Start Up <br />
                      d) Businesses
                    </Paragraph>
                  </div>
                </div>

                <div className={itemOuterStyle}>
                  <div className={itemInnerStyle}>
                    <div className="w-full flex justify-center">
                      <Share2 size={100} strokeWidth={1} color="#fbaa68"/>
                    </div>
                    <Paragraph>
                      <span className="font-semibold">Decentralised Technology</span> - In our project,
                      we take existing data from existing databases. We expect that these systems will continue,
                      but can be improved with a higher level system than can combine and integrate these data sets.
                      This is a concept known as ‘federation’, where source data continues to be found in it’s current
                      system, but is aggregated by system above.
                    </Paragraph>
                  </div>
                </div>

                <div className={itemOuterStyle}>
                  <div className={itemInnerStyle}>
                    <div className="w-full flex justify-center">
                      <DatabaseZap size={100} strokeWidth={1} color="#1a6aff"/>
                    </div>
                    <Paragraph>
                      <span className="font-semibold">Interoperability and Standardisation</span> refers to how data
                      (it can also refer to physical objects, such as spare parts) can be introduced and used by other
                      systems. The more specific the data is to one system, typically the more difficult it is to make
                      it interoperable for many systems.
                    </Paragraph>
                  </div>
                </div>

                <div className={itemOuterStyle}>
                  <div className={itemInnerStyle}>
                    <div className="w-full flex justify-center">
                      <Boxes size={100} strokeWidth={1} color="#19b5a2"/>
                    </div>
                    <Paragraph>
                      <span className="font-semibold">New Internet Technology</span> can refer to either completely new
                      technologies, or innovative combinations of existing innovative technologies into a new stack.
                      We are using the latter approach, by combing AI, Blockchain and interoperability approaches
                      into one stack.
                    </Paragraph>
                  </div>
                </div>

              </div>

            </div>
          </div>

        </div>

      </PageFC>

    </>
  );
}

