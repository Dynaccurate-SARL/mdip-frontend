"use client"
import BasicCard from "@/components/landing/basic-card";
import ContactUs from "@/components/landing/contact-us";
import { PageTitle } from "@/components/ui/custom-texts";
import Image from "next/image";
import logoSargasso from "@assets/logo-sargasso.png"
import logoPillCheck from "@assets/logo-pillcheck.png"
import logoDynaccurate from "@assets/logo-dynaccurate.png"
import bannerDesktop from "@assets/banner-desktop.png"
import bannerMobile from "@assets/banner-mobile.png"
import bannerTablet from "@assets/banner-tablet.png"
import RelatedPosts from "@/components/landing/related-posts";
import { Database, Network, PillBottle } from "lucide-react";
import { useBreakpoint } from "@/lib/utils";

const relatedPosts = [
  {
    id: 1,
    title: "Advanced Next.js Routing Strategies",
    likes: 25,
    image: "https://picsum.photos/854/480",
    href: 'https://www.amazon.com.br/'
  },
  {
    id: 2,
    title: "Optimizing Images in Next.js Applications",
    likes: 30,
    image: "https://picsum.photos/854/480",
    href: 'https://www.amazon.com.br/'
  },
  {
    id: 3,
    title: "Building a Blog with Next.js and Tailwind",
    likes: 35,
    image: "https://picsum.photos/854/480",
    href: 'https://www.amazon.com.br/'
  },
  {
    id: 4,
    title: "Server Components vs. Client Components",
    likes: 40,
    image: "https://picsum.photos/854/480",
    href: 'https://www.amazon.com.br/'
  },
  {
    id: 5,
    title: "Next.js Authentication Patterns",
    likes: 45,
    image: "https://picsum.photos/854/480",
    href: 'https://www.amazon.com.br/'
  },
];

export default function Home() {

  const { isMobile, isTablet, isDesktop } = useBreakpoint()
  
  return (
    <div className="flex flex-col items-center gap-y-8">

        {isMobile && (
          <div className="relative w-full">

            <Image
              src={bannerMobile}
              alt="Banner Mobile"
              className="w-full"
            />

            <div className="flex flex-col items-center md:flex-row absolute top-1/8">
              <div className="flex flex-col gap-y-4 text-md mx-4 text-white text-justify drop-shadow-[0_1px_1px_rgba(0,0,0,0.8)]">
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam in dui mauris. Vivamus hendrerit arcu sed erat molestie vehicula.
                </p>
                <p>
                  Sed auctor neque eu tellus rhoncus ut eleifend nibh porttitor. Ut in nulla enim. Phasellus molestie magna non est bibendum.
                </p>
              </div>
        
              <button className="bg-white/90 hover:bg-white transition-colors duration-300 
                                text-sky-600 font-bold py-3 px-6 rounded-full
                                text-lg md:text-xl shadow-lg
                                flex items-center gap-2 mt-6">
                Search for medications
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
          </div>
        )}

        {isTablet && (
          <div className="relative w-full flex flex-col md:flex-row md:items-center md:justify-center">
            <Image
              src={bannerTablet}
              alt="Banner Tablet"
              className="w-full"
            />

            <div className="absolute flex flex-col items-center md:flex-row top-1/8 w-full px-4">
              <div className="flex flex-col gap-y-4 md:w-2/3 text-md mx-4 text-white text-justify drop-shadow-[0_1px_1px_rgba(0,0,0,0.8)]">
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam in dui mauris. Vivamus hendrerit arcu sed erat molestie vehicula.
                </p>
                <p>
                  Sed auctor neque eu tellus rhoncus ut eleifend nibh porttitor. Ut in nulla enim. Phasellus molestie magna non est bibendum.
                </p>
              </div>
        
              <button className="bg-white/90 hover:bg-white transition-colors duration-300 
                                text-sky-600 font-bold py-3 px-6 rounded-full md:w-1/3
                                text-lg shadow-lg
                                flex items-center gap-2 mt-6 mx-4">
                Search for medications
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
          </div>
        )}

        {isDesktop && (
          <div className="relative w-full">
            <Image
              src={bannerDesktop}
              alt="Banner Desktop"
              className="w-full h-auto object-cover"
            />
            
            <div className="absolute top-1/4 left-8 max-w-md text-white space-y-4">
              <p className="text-md drop-shadow-[0_1px_1px_rgba(0,0,0,0.8)]">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam in dui mauris. Vivamus hendrerit arcu sed erat molestie vehicula.
              </p>
              <p className="text-md drop-shadow-[0_1px_1px_rgba(0,0,0,0.8)]">
                Sed auctor neque eu tellus rhoncus ut eleifend nibh porttitor. Ut in nulla enim. Phasellus molestie magna non est bibendum.
              </p>
            </div>
      
            <div className="absolute top-1/2 right-18 transform -translate-y-1/2">
              <button className="bg-white/90 hover:bg-white transition-colors duration-300 
                                text-sky-600 font-bold py-3 px-6 rounded-full
                                text-lg md:text-xl shadow-lg
                                flex items-center gap-2">
                Search for medications
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
          </div>
        )}

      <div className="flex flex-col items-center gap-y-8 pb-4 px-6">

        <div className="w-full lg:w-4/5 flex flex-col items-center md:flex-row gap-y-4 md:gap-y-0 md:justify-between gap-x-4">
          <Image
            src={logoDynaccurate}
            alt="Dynaccurate Logo"
            width={isMobile ? 280 : 240}
            className="object-contain h-[70px]"
          />
          <Image
            src={logoPillCheck}
            alt="Pillcheck Logo"
            width={isMobile ? 280 : 240}
            className="object-contain h-[70px]"
          />
          <Image
            src={logoSargasso}
            alt="Sargasso Logo"
            width={isMobile ? 280 : 220}
            className="object-contain h-[70px]"
          />
        </div>

        <div className="flex flex-col w-full text-justify gap-y-2">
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

        <div className="flex flex-col items-center gap-y-0 lg:gap-y-4">
          <PageTitle>Our objectives</PageTitle>

          <div className="flex flex-wrap gap-x-0 lg:gap-x-6 lg:flex-nowrap">
            <BasicCard className="min-w-[225px] w-full lg:w-1/3 mt-4 lg:mt-0">
              <Database size={100} strokeWidth={1} color="#1bb4a3"/>
              <div className="font-semibold text-justify">
                Using AI for Interoperability and Blockchain to combine open
                source medications data into a user-friendly database.
              </div>
              <div className="text-justify">
                We will be using AI technologies to achieve Semantic
                Interoperability between different medications datasets published
                or provided by public authorities, such as regulators, terminology
                severs, medicines agencies or pharma industry bodies.
              </div>
              <div className="text-justify">
                For each individual source, we will write the source to the Blockchain 
                as a demonstration of how to ensure provenance.
              </div>
            </BasicCard>

            <BasicCard className="min-w-[225px] w-full lg:w-1/3 mt-4 lg:mt-0">
              <PillBottle size={100} strokeWidth={1} color="#faaa68"/>
              <div className="font-semibold text-justify">
                Highlighting medications that may cause an adverse pharmacogenomic 
                impact, and bring wider attention to this patient safety area.
              </div>
              <div className="text-justify">
                Pharmacogenomics refers to the branch of genetics which studies 
                the way in which an individual's genetic attributes may affect 
                their personal response to therapeutic drugs. This is also known 
                as a gene/drug reaction, and it can be an adverse effect for a 
                patient, similar to drug/drug and food/drug reactions. 
              </div>
              <div className="text-justify">
                This is an emerging field, but an important one, as gene/drug reactions can be fatal.
              </div>
            </BasicCard>

            <BasicCard className="min-w-[225px] w-full lg:w-1/3 mt-4 lg:mt-0">
              <Network size={100} strokeWidth={1} color="#e2b9b9"/>
              <div className="font-semibold text-justify">
                An exemplar project of linked open source data demonstrating how 
                new technologies increase trust and reduce costs for authoritative data. 
              </div>
              <div className="text-justify">
                An important part of this project is demonstrating to stakeholders how 
                it is possible to aggregate important, publicly available sources of information. 
                This is necessary to achieve lower spending and wider applications in the field 
                of health, and in this case, the management of medications, stock control, 
                adverse reaction tracking as well supplies and budgetary control. It is also 
                helps fight against counterfeit medications.
              </div>
            </BasicCard>
          </div>
        </div>

        <RelatedPosts posts={relatedPosts} />

        <ContactUs />

        <div className="mt-4 lg:mt-0 w-full flex flex-col text-justify items-center justify-center">
          <div className="flex flex-col gap-y-4 md:flex-row md:gap-x-4">
            <div className="flex items-center bg-orange-100 rounded-lg p-4 w-full md:w-1/2 shadow-md">
              The NGI Sargasso project accelerates development of human-centric
              and trustworthy internet solutions that embody openness,
              inclusivity, and sustainability.
            </div>
            <div className="flex items-center bg-orange-100 rounded-lg p-4 w-full md:w-1/2 shadow-md">
              Projects cover: Trust, Data sovereignty, Digital identity, Internet
              architecture & renovation, Decentralized technology,
              Interoperability & standardization and New internet technology.
            </div>
          </div>
        </div>

      </div>


    </div>
  );
}

