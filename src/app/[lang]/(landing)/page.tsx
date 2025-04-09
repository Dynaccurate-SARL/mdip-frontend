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
    <div className=" w-full overflow-hidden gap-y-4">

      {/*  */}

      <PageTitle>Medications Data Interoperability Project</PageTitle>
      <div>
        The Medications Data Interoperability Project (MDIP) is funded project 
        conducted by Dynaccurate and Pillcheck to create a large scale database of linked 
        medications sourced from the EU, Canada, UK and USA which will flag medications 
        associated with potential pharmacogenomic impacts
      </div>
      <Image
        src={pharmacy}
        alt="pharmacy"
      />

      {/*  */}

      <PageTitle>Our objectives</PageTitle>
      
      <div className="w-full flex px-4">
        <BasicCard>
          <Image
            src={provisoryImage1}
            height={100}
            alt=""
          />
          <div className="font-bold">
            Using AI for Interoperability and Blockchain to combine open source 
            medications data into a user-friendly database.
          </div>
          <div>
            We will be using AI technologies to achieve Semantic Interoperability between 
            different medications datasets published or provided by public authorities, 
            such as regulators, terminology severs, medicines agencies or pharma industry bodies.
            For each individual source, we will write the source to the Blockchain as a demonstration 
            of how to ensure provenance.
          </div>
        </BasicCard>
        <BasicCard>
          <Image
            src={provisoryImage2}
            height={100}
            alt=""
          />
          <div className="font-bold">
            Using AI for Interoperability and Blockchain to combine open source 
            medications data into a user-friendly database.
          </div>
          <div>
            We will be using AI technologies to achieve Semantic Interoperability between 
            different medications datasets published or provided by public authorities, 
            such as regulators, terminology severs, medicines agencies or pharma industry bodies.
            For each individual source, we will write the source to the Blockchain as a demonstration 
            of how to ensure provenance.
          </div>
        </BasicCard>
        <BasicCard>
          <Image
            src={provisoryImage3}
            height={100}
            alt=""
          />
          <div className="font-bold">
            Using AI for Interoperability and Blockchain to combine open source 
            medications data into a user-friendly database.
          </div>
          <div>
            We will be using AI technologies to achieve Semantic Interoperability between 
            different medications datasets published or provided by public authorities, 
            such as regulators, terminology severs, medicines agencies or pharma industry bodies.
            For each individual source, we will write the source to the Blockchain as a demonstration 
            of how to ensure provenance.
          </div>
        </BasicCard>
      </div>

      <BasicCard
        bgColor="bg-blue-500"
        textColor="text-white"
      >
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
      </BasicCard>

      {/*  */}

      <div className="w-[90%] mx-auto">
        <Image
          src={provisoryImage4}
          alt=""
        />
      </div>

      {/*  */}

      <PageTitle>Catch up on our latest posts</PageTitle>

      <div className="flex w-full justify-center bg-blue-400 py-6 mt-4">
        <ContactUs />
      </div>

      {/*  */}

      <BasicCard
        bgColor="bg-blue-500"
        textColor="text-white"
        className="mt-4"
      >
        <div>
          The NGI Sargasso project accelerates development of human-centric and trustworthy internet 
          solutions that embody openness, inclusivity, and sustainability.
        </div>
        <div>
          Projects cover: Trust, Data sovereignty, Digital identity, 
          Internet architecture & renovation, Decentralized technology, 
          Interoperability & standardization and New internet technology
        </div>
      </BasicCard>


    </div>

  );
}
