import BasicCard from "@/components/landing/basic-card";
import ContactUs from "@/components/landing/contact-us";
import { PageTitle } from "@/components/ui/custom-texts";
import pharmacy from "@assets/pharmacy.png";
import provisoryImage1 from "@assets/provisoryImage1.png";
import provisoryImage2 from "@assets/provisoryImage2.png";
import provisoryImage3 from "@assets/provisoryImage3.png";
import provisoryImage4 from "@assets/provisoryImage4.png";
import mdipLogo from "@assets/mdip-logo.png";
import Image from "next/image";
import RelatedPosts from "@/components/landing/related-posts";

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
  return (
    // all provisory
    <div className="flex flex-col gap-y-8">
      <div className="flex justify-center w-full">
        <div className="w-3/6">
          <RelatedPosts posts={relatedPosts} />
        </div>
      </div>

      <div>
        <div className="flex">
          <div className="h-[20px]">
            <Image
              src={mdipLogo}
              alt="logo"
              className="object-contain"
              height={40}
            />
          </div>
          <PageTitle className="ml-4">
            <div>Medications Data</div>
            <div>Interoperability Project</div>
          </PageTitle>
        </div>

        <div className="flex flex-col md:flex-row gap-x-8 mt-4">
          <div className="flex flex-col text-justify gap-y-2 w-full lg:w-1/2 text-sm md:text-base lg:text-lg">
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
          <Image
            src={pharmacy}
            alt="pharmacy"
            className="object-contain mt-2 w-full lg:w-1/2 hidden lg:block"
          />
          {/* improve classname */}
        </div>
      </div>

      <div>
        <PageTitle>Our objectives</PageTitle>

        <div className="flex flex-wrap gap-x-12 md:flex-nowrap">
          <BasicCard className="min-w-[225px] mt-4 md:mt-0">
            <Image
              src={provisoryImage1}
              height={100}
              alt=""
            />
            <div className="font-bold">
              Using AI for Interoperability and Blockchain to combine open
              source medications data into a user-friendly database.
            </div>
            <div className="text-justify">
              We will be using AI technologies to achieve Semantic
              Interoperability between different medications datasets published
              or provided by public authorities, such as regulators, terminology
              severs, medicines agencies or pharma industry bodies. For each
              individual source, we will write the source to the Blockchain as a
              demonstration of how to ensure provenance.
            </div>
          </BasicCard>

          <BasicCard className="min-w-[225x] mt-4 md:mt-0">
            <Image src={provisoryImage2} height={100} alt="" />
            <div className="font-bold">
              Using AI for Interoperability and Blockchain to combine open
              source medications data into a user-friendly database.
            </div>
            <div className="text-justify">
              We will be using AI technologies to achieve Semantic
              Interoperability between different medications datasets published
              or provided by public authorities, such as regulators, terminology
              severs, medicines agencies or pharma industry bodies. For each
              individual source, we will write the source to the Blockchain as a
              demonstration of how to ensure provenance.
            </div>
          </BasicCard>

          <BasicCard className="min-w-[225x] mt-4 md:mt-0">
            <Image src={provisoryImage3} height={100} alt="" />
            <div className="font-bold">
              Using AI for Interoperability and Blockchain to combine open
              source medications data into a user-friendly database.
            </div>
            <div className="text-justify">
              We will be using AI technologies to achieve Semantic
              Interoperability between different medications datasets published
              or provided by public authorities, such as regulators, terminology
              severs, medicines agencies or pharma industry bodies. For each
              individual source, we will write the source to the Blockchain as a
              demonstration of how to ensure provenance.
            </div>
          </BasicCard>
        </div>
      </div>

      <div className="w-full md:w-2/3">
        <ContactUs />
      </div>

      <div className="lg:flex lg:gap-x-4">

        <div className="bg-white rounded-lg w-full mt-4 lg:mt-0 p-4 border">
          <PageTitle>Catch up on our latest posts</PageTitle>
          <div className="w-full overflow-x-auto bg-red-300">
            <Image src={provisoryImage4} alt="" />
          </div>
        </div>
      </div>

      <BasicCard className="mt-4 lg:mt-0 w-full flex flex-col text-justify items-center justify-center">
        <div className="flex flex-col gap-y-4 md:flex-row md:gap-x-4">
          <div className="flex items-center bg-orange-100 rounded-lg p-4 w-full md:w-1/2">
            The NGI Sargasso project accelerates development of human-centric
            and trustworthy internet solutions that embody openness,
            inclusivity, and sustainability.
          </div>
          <div className="flex items-center bg-orange-100 rounded-lg p-4 w-full md:w-1/2">
            Projects cover: Trust, Data sovereignty, Digital identity, Internet
            architecture & renovation, Decentralized technology,
            Interoperability & standardization and New internet technology
          </div>
        </div>
      </BasicCard>
    </div>
  );
}
