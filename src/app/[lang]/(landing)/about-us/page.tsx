"use client"
import { Paragraph } from "@/components/ui/custom-texts";
import logoSargasso from "@assets/logo-sargasso.png";
import logoPillCheck from "@assets/logo-pillcheck.png";
import logoDynaccurate from "@assets/logo-dynaccurate.png";
import Image from "next/image";
import { PageFC } from "@/components/landing/page-component";
import Link from "next/link";

export default function AboutUs() {
  
  return (
    <>
      <PageFC className="items-center">
        <div className="max-w-6xl flex flex-col items-center gap-y-4">
          <Image
            src={logoDynaccurate}
            alt="Logo Dynaccurate"
            className="w-[250px] md:w-[350px]"
          />

          <Paragraph>
            <Link href="https://www.dynaccurate.com/" passHref legacyBehavior>
              <a target="_blank" className="text-sky-600 hover:underline" rel="noopener noreferrer">Dynaccurate</a>
            </Link> emerged from a group of health informatics experts working on 
              technology that began in a series of campus research projects. Dr Silvio Cardoso, 
              CTO, was focussing on how to develop interoperability tools for clinical data, 
              and subsequently partnered with with Dermot Doyle, CEO, to commercialise the technology. 
              The team won funding from the Luxembourg National Research Fund (FNR) in 2020 and 
              then successfully applied to, and graduated from, the national startup support 
              programme called Fit4STart, run by Luxinnovation in 2022.  
          </Paragraph>
          <Paragraph>
            The company has contributed to standards discussions in both Luxembourg, 
            where Dermot was Chair/Co-Chair of the Gaia-X Luxembourg Working Groups 
            on Trusted AI and Standards & Interoperability, and also in the UK, where 
            the company made a presentation at the NHS England sponsored INTEROPen Hackathon 
            on medicines interoperability.
          </Paragraph>
          <Paragraph>
            Since then, and after hundreds of conversations with doctors, nurses, pharmacists, 
            interoperability experts, data scientists and other experts in the health, 
            pharma and life science sectors, we realised that we had to provide end-to-end 
            clinical applications. Doctors and nurses are simply too busy focusing on patient 
            treatment and wellness to think about individual innovations in data science and AI. 
            At the same time, they need as much support as modern technology can give to them.
            For this reason, we decided to compact all of our technology expertise in AI, 
            interoperability and blockchain into a single clinical application layer.
          </Paragraph>
          <Paragraph className="self-start">
            Our vision is a world where patient data is accurate, easily managed, 
            and accessible to the clinician, patient and researcher from the same source. 
          </Paragraph>
        </div>
      </PageFC>

      <PageFC className="items-center">
        <div className="max-w-6xl flex flex-col items-center gap-y-4">
          <Image
            src={logoPillCheck}
            alt="Logo Pillcheck"
            className="w-[250px] md:w-[350px]"
          />

          <Paragraph>
            Providing pharmacogenomic (PGx) services since 2017, <Link href="https://www.pillcheck.ca/" passHref legacyBehavior>
              <a target="_blank" className="text-sky-600 hover:underline" rel="noopener noreferrer">Pillcheck</a>
            </Link> helps individuals and their healthcare providers choose the right medications to feel better sooner.
            Many health plans partner with Pillcheck to bring the positive health impacts of 
            precision medicine to their members.
          </Paragraph>
          <Paragraph>
            Pillcheck was the first platform combining DNA analysis with clinical pharmacy 
            services, and we remain leaders in the field. We operate in North America and Europe, 
            complying with healthcare and data privacy regulations globally.
          </Paragraph>
          <Paragraph>
            Our multi-lingual software-enabled service integrates expert pharmacist reviews and 
            delivers the consistent application of precision medicine insights for individuals, 
            businesses, and healthcare providers. Pillcheck’s technology architecture addresses the 
            demand for rapid deployment, flexible configuration, and evolving precision medicine 
            programs over time based on data analysis.
          </Paragraph>
        </div>
      </PageFC> 

      <PageFC className="items-center">
        <div className="max-w-6xl flex flex-col items-center gap-y-4">
          <Image
            src={logoSargasso}
            alt="Logo Sargasso"
            className="w-[250px] md:w-[350px]"
          />

          <Paragraph>
            BUILDING BRIDGES FOR THE FUTURE OF THE INTERNET
          </Paragraph>
          <Paragraph>
            <Link href="https://ngisargasso.eu/" passHref legacyBehavior>
              <a target="_blank" className="text-sky-600 hover:underline" rel="noopener noreferrer">NGI Sargasso</a>
            </Link> is a European Commission-funded cascade funding program dedicated to 
            fostering innovation and strengthening collaboration between the European Union, 
            the United States, and Canada in the field of next-generation internet (NGI) technologies.
            Our mission is to accelerate the development of human-centric and trustworthy internet 
            solutions that embody openness, inclusivity, and sustainability.
            We go beyond funding by offering beneficiaries a complete training program to equip them 
            with the tools to succeed in business development and market research.
          </Paragraph>
        </div>
      </PageFC> 
    </>
  );
}

