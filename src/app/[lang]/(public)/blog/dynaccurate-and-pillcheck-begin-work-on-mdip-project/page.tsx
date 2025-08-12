import { AspectRatio } from "@/components/ui/aspect-ratio";
import type { Metadata } from "next";
import Image from "next/image";
import { ArticleHeader } from "../article-header";

export function generateMetadata(): Metadata {
  return {
    title: "Blog - Dynaccurate and Pillcheck begin work on MDIP project | MDIP",
    description: "Dynaccurate and Pillcheck begin work on MDIP project",
  };
}

export default function BlogPost1() {
  return (
    <div className="flex max-w-3xl mx-auto">
      <article className="prose prose-sky">
        <ArticleHeader
          date="Mar 7, 2025"
          readTime="1 min read"
          authorName="Dermot Doyle"
          authorNameInitials="DD"
          authorAvatar="/assets/avatars/dermot.jpg"
          authorDescription="Dynaccurate CEO"
        >
          <h1>Dynaccurate and Pillcheck begin work on MDIP project</h1>
          <h2>MDIP: Medications Data Interoperability Project</h2>
        </ArticleHeader>

        <div className="not-prose overflow-hidden rounded-lg border">
          <AspectRatio ratio={16 / 9} className="bg-muted">
            <Image
              src="/assets/blog/pills-illustration.jpg"
              alt="post cover image"
              fill
              className="object-cover transition-all hover:scale-105 duration-300"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </AspectRatio>
        </div>
        <p>
          The Medications Data Interoperability Project (MDIP) intends to
          provide a &lsquo;single source of truth&rsquo; for medications data
          internationally by using a future-proof data architecture
          incorporating AI, ontologies and blockchain, enriched by
          pharmacogenomic data, to improve patient safety globally.
        </p>
        <p>
          Medications data is vital to patient safety and public health costs
          reduction yet few countries have comprehensive open access databases
          at reasonable cost. MDIP will show the relative simplicity and low
          cost of linking related medications across jurisdictions by using new
          technologies (ontology management using AI and blockchain for
          provenance). This NGI Sargasso project will create an open access
          website that links official medications data across EU, Canada and UK
          with pharmacogenomic (PGx) “flags”.
        </p>
        <ul>
          <li>
            Partners:{" "}
            <a
              href="https://www.dynaccurate.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Dynaccurate SARL (Luxembourg)
            </a>{" "}
            and{" "}
            <a
              href="https://www.pillcheck.ca/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Pillcheck Inc
            </a>{" "}
            (Canada).
          </li>
          <li>Duration: 9 months.</li>
        </ul>
      </article>
    </div>
  );
}
