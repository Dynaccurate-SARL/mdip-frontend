"use client";

import ContactUs from "@/components/landing/contact-us";
import Image from "next/image";
import RelatedPosts from "@/components/landing/related-posts";
import { Database, Network, PillBottle, Search } from "lucide-react";
import { LinkButton } from "@/components/ui/link-button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const relatedPosts = [
  {
    id: 1,
    title: "Advanced Next.js Routing Strategies",
    likes: 25,
    image: "https://picsum.photos/854/480",
    href: "https://www.amazon.com.br/",
  },
  {
    id: 2,
    title: "Optimizing Images in Next.js Applications",
    likes: 30,
    image: "https://picsum.photos/854/480",
    href: "https://www.amazon.com.br/",
  },
  {
    id: 3,
    title: "Building a Blog with Next.js and Tailwind",
    likes: 35,
    image: "https://picsum.photos/854/480",
    href: "https://www.amazon.com.br/",
  },
  {
    id: 4,
    title: "Server Components vs. Client Components",
    likes: 40,
    image: "https://picsum.photos/854/480",
    href: "https://www.amazon.com.br/",
  },
  {
    id: 5,
    title: "Next.js Authentication Patterns",
    likes: 45,
    image: "https://picsum.photos/854/480",
    href: "https://www.amazon.com.br/",
  },
];

export default function Home() {
  return (
    <>
      <section className="w-full shadow-lg">
        <div
          className="w-full"
          style={{
            background:
              "linear-gradient(90deg,rgba(70, 151, 250, 1) 0%, rgba(77, 157, 255, 1) 35%, rgba(0, 95, 212, 1) 100%)",
          }}
        >
          <div className="w-full bg-[url('/assets/banner.png')] bg-cover">
            <div className="container py-12 md:py-24 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="w-full md:w-1/2 text-white space-y-4">
                <h2 className="text-2xl md:text-3xl font-bold">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  Nullam in dui mauris. Vivamus hendrerit arcu sed erat molestie
                  vehicula.
                </h2>
                <p className="text-sky-100">
                  Sed auctor neque eu tellus rhoncus ut eleifend nibh porttitor.
                  Ut in nulla enim. Phasellus molestie magna non est bibendum.
                </p>
              </div>

              <LinkButton
                href="/medication-search"
                variant="secondary"
                className="rounded-full h-12 px-4 shadow-2xl shadow-indigo-800 bg-indigo-700 text-white hover:bg-indigo-900"
              >
                <Search />
                Search for medications
              </LinkButton>
            </div>
          </div>
        </div>

        <div className="container">
          <div className="flex items-center justify-evenly gap-6 max-md:flex-col  py-5">
            <Image
              src="/assets/logos/logo-dynaccurate.png"
              alt="Dynaccurate Logo"
              className="object-contain"
              width={230}
              height={100}
            />

            <Image
              src="/assets/logos/logo-pillcheck.png"
              alt="Pillcheck Logo"
              className="object-contain"
              width={230}
              height={100}
            />

            <Image
              src="/assets/logos/logo-sargasso.png"
              alt="Sargasso Logo"
              className="object-contain"
              width={230}
              height={100}
            />
          </div>
        </div>
      </section>

      {/* Project Description */}
      <section className="py-12 bg-white">
        <div className="container space-y-8">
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

          <h2 className="text-2xl font-bold text-center text-sky-600">
            Our objectives
          </h2>

          <div className="grid lg:grid-cols-3 gap-6">
            <Card>
              <CardHeader className="flex flex-col items-center">
                <Database className="h-12 w-12 text-emerald-500 mb-2" />
                <CardTitle>Using AI for Interoperability</CardTitle>
              </CardHeader>
              <CardContent>
                <p>
                  Using AI for Interoperability and Blockchain to combine open
                  source medications data into a user-friendly database.
                </p>
                <p className="mt-4">
                  We will be using AI technologies to achieve Semantic
                  Interoperability between different medications datasets
                  published or provided by public authorities, such as
                  regulators, terminology severs, medicines agencies or pharma
                  industry bodies.
                </p>
                <p className="mt-4">
                  For each individual source, we will write the source to the
                  Blockchain as a demonstration of how to ensure provenance.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-col items-center">
                <PillBottle className="h-12 w-12 text-amber-500 mb-2" />
                <CardTitle>Highlighting Pharmacogenomic Impact</CardTitle>
              </CardHeader>
              <CardContent>
                <p>
                  Highlighting medications that may cause an adverse
                  pharmacogenomic impact, and bring wider attention to this
                  patient safety area.
                </p>
                <p className="mt-4">
                  Pharmacogenomics refers to the branch of genetics which
                  studies the way in which an individual&apos;s genetic
                  attributes may affect their personal response to therapeutic
                  drugs. This is also known as a gene/drug reaction, and it can
                  be an adverse effect for a patient, similar to drug/drug and
                  food/drug reactions.
                </p>
                <p className="mt-4">
                  This is an emerging field, but an important one, as gene/drug
                  reactions can be fatal.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-col items-center">
                <Network className="h-12 w-12 text-sky-500 mb-2" />
                <CardTitle>Exemplar Open Source Data</CardTitle>
              </CardHeader>
              <CardContent>
                <p>
                  An exemplar project of linked open source data demonstrating
                  how new technologies increase trust and reduce costs for
                  authoritative data.
                </p>
                <p className="mt-4">
                  An important part of this project is demonstrating to
                  stakeholders how it is possible to aggregate important,
                  publicly available sources of information. This is necessary
                  to achieve lower spending and wider applications in the field
                  of health, and in this case, the management of medications,
                  stock control, adverse reaction tracking as well supplies and
                  budgetary control. It is also helps fight against counterfeit
                  medications.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="container">
        <RelatedPosts posts={relatedPosts} />
      </section>

      <section className="container">
        <ContactUs />
      </section>
    </>
  );
}
