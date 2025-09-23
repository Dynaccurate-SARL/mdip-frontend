import type { Metadata } from "next";
import ContactUs from "@/components/landing/contact-us";
import Image from "next/image";
import RelatedPost from "@/components/ui/blog-related-post";
import { Database, Network, PillBottle, Search } from "lucide-react";
import { LinkButton } from "@/components/ui/link-button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { mdipBlogArticles } from "./blog/articles";

export function generateMetadata(): Metadata {
  return {
    title: "MDIP",
    description: "Medications Data Interoperability Project",
  };
}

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
            <div className="container py-12 md:py-24 flex flex-col md:flex-row items-center justify-between gap-8 ">
              <div className="w-full md:w-1/2 text-white space-y-4">
                <h2 className="text-2xl md:text-3xl font-bold">
                  Welcome to the MDIP! Here you can search for medications and
                  check pharmacogenetic associations.
                </h2>
                <p className="text-sky-100">
                  We also have lots of educational resources and information.
                </p>
              </div>

              <LinkButton
                href="/medication-search"
                variant="secondary"
                className="rounded-full h-12 px-4 md:mr-11 shadow-2xl shadow-indigo-800 bg-indigo-700 text-white hover:bg-indigo-900 transition-transform duration-200 hover:scale-120"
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
              The Medications Data Interoperability Project (MDIP) was a Horizon
              funded project conducted by Dynaccurate and Pillcheck to create a
              large scale database of linked medications sourced from the EU,
              Canada, UK and USA that flagged medications associated with
              potential pharmacogenomic impacts.
            </p>
            <p>
              Our project began in January 2025 and concluded in September 2025.
              We gathered close to one million medications references from
              across the target countries and now display those which have a
              pharmacogenomic flag in a searchable database. Make sure to visit
              our <a href="https://github.com/Dynaccurate-SARL">GitHub</a> if
              you want to reuse any of the deliverables from this project.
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
                  <i>
                    Using AI for Interoperability and Blockchain to combine open
                    source medications data into a user-friendly database.
                  </i>
                </p>
                <p className="mt-4">
                  We use AI technologies to achieve Semantic Interoperability
                  between different medications datasets published or provided
                  by public authorities, such as regulators, terminology severs,
                  medicines agencies or pharma industry bodies.
                </p>
                <p className="mt-4">
                  For each individual source, we write the metadata to the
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
                  <i>
                    Highlighting medications that may cause an adverse
                    pharmacogenomic impact, and bring wider attention to this
                    patient safety area.
                  </i>
                </p>
                <p className="mt-4">
                  Pharmacogenomics refers to the branch of genetics which
                  studies the way in which an individual's genetic attributes
                  may affect their personal response to therapeutic drugs. This
                  is also known as a gene/drug reaction, and it can be an
                  adverse effect for a patient, similar to drug/drug and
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
                  <i>
                    An exemplar project of linked open source data demonstrating
                    how new technologies increase trust and reduce costs for
                    authoritative data.
                  </i>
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

      <section className="container max-sm:hidden">
        <RelatedPost posts={mdipBlogArticles} />
      </section>

      <section className="container">
        <ContactUs />
      </section>
    </>
  );
}
