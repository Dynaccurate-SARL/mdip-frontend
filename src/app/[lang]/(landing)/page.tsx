import BasicCard from "@/components/landing/basic-card";
import ContactUs from "@/components/landing/contact-us";
import { PageTitle } from "@/components/ui/custom-texts";
import pharmacy from "@assets/pharmacy.png"
import provisoryImage1 from "@assets/provisoryImage1.png"
import provisoryImage2 from "@assets/provisoryImage2.png"
import provisoryImage3 from "@assets/provisoryImage3.png"
import provisoryImage4 from "@assets/provisoryImage4.png"
import Image from "next/image";

export default function Home() {
  return (
    // all provisory
    <div className="flex flex-col gap-y-8">
      <div>
        <PageTitle>Medications Data Interoperability Project</PageTitle>

        <div className="flex flex-col">
          <div className="text-justify">
            The Medications Data Interoperability Project (MDIP) is funded project 
            conducted by Dynaccurate and Pillcheck to create a large scale database of linked 
            medications sourced from the EU, Canada, UK and USA which will flag medications 
            associated with potential pharmacogenomic impacts
          </div>
          <Image
            src={pharmacy}
            alt="pharmacy"
            className="mt-2"
          />
        </div>
      </div>

      <div>
        <PageTitle>Our objectives</PageTitle>
        
        <div className="flex flex-wrap gap-x-8 md:flex-nowrap">
          <BasicCard className="min-w-[225x] mt-4 md:mt-0">
            <Image
              src={provisoryImage1}
              height={100}
              alt=""
            />
            <div className="font-bold">
              Using AI for Interoperability and Blockchain to combine open source 
              medications data into a user-friendly database.
            </div>
            <div className="text-justify">
              We will be using AI technologies to achieve Semantic Interoperability between 
              different medications datasets published or provided by public authorities, 
              such as regulators, terminology severs, medicines agencies or pharma industry bodies.
              For each individual source, we will write the source to the Blockchain as a demonstration 
              of how to ensure provenance.
            </div>
          </BasicCard>

          <BasicCard className="min-w-[225x] mt-4 md:mt-0">
            <Image
              src={provisoryImage2}
              height={100}
              alt=""
            />
            <div className="font-bold">
              Using AI for Interoperability and Blockchain to combine open source 
              medications data into a user-friendly database.
            </div>
            <div className="text-justify">
              We will be using AI technologies to achieve Semantic Interoperability between 
              different medications datasets published or provided by public authorities, 
              such as regulators, terminology severs, medicines agencies or pharma industry bodies.
              For each individual source, we will write the source to the Blockchain as a demonstration 
              of how to ensure provenance.
            </div>
          </BasicCard>

          <BasicCard className="min-w-[225x] mt-4 md:mt-0">
            <Image
              src={provisoryImage3}
              height={100}
              alt=""
            />
            <div className="font-bold">
              Using AI for Interoperability and Blockchain to combine open source 
              medications data into a user-friendly database.
            </div>
            <div className="text-justify">
              We will be using AI technologies to achieve Semantic Interoperability between 
              different medications datasets published or provided by public authorities, 
              such as regulators, terminology severs, medicines agencies or pharma industry bodies.
              For each individual source, we will write the source to the Blockchain as a demonstration 
              of how to ensure provenance.
            </div>
          </BasicCard>
        </div>
      </div>

      <div className="lg:flex lg:gap-x-4">
        <ContactUs />
        <BasicCard
          className="mt-4 lg:mt-0 w-full lg:w-1/2 border p-8 flex flex-col text-justify items-center justify-center"
        >
          <div className="flex flex-col gap-y-4">
            <div>
              The NGI Sargasso project accelerates development of human-centric and trustworthy internet 
              solutions that embody openness, inclusivity, and sustainability.
            </div>
            <div>
              Projects cover: Trust, Data sovereignty, Digital identity, 
              Internet architecture & renovation, Decentralized technology, 
              Interoperability & standardization and New internet technology
            </div>
            <div>
              Our project began in January 2025 and we are already gathering medications data from 
              across the target countries in the EU, UK, USA and Canada. Behind the scenes we are 
              building up our medications database, which will be released here in a user-friendly, 
              searchable website. For now, while we build our technology, we will be posting updates 
              here for all stakeholders.  We will also be expanding this website, so feel free to check back here regularly.
            </div>
            <div>
              Make sure to follow us on our social media channels too, and reach out to us with any 
              queries via our contact form below.
            </div>
          </div>

        </BasicCard>

      </div>

      <div>
        <PageTitle>Catch up on our latest posts</PageTitle>

        <div className="w-[90%]">
          <Image
            src={provisoryImage4}
            alt=""
          />
        </div>
      </div>
    </div>

  );
}
