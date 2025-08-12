import { AspectRatio } from "@/components/ui/aspect-ratio";
import type { Metadata } from "next";
import Image from "next/image";
import { ArticleHeader } from "../article-header";

export function generateMetadata(): Metadata {
  return {
    title: "Blog - How we are gathering our data",
    description: "How we are gathering our data",
  };
}

export default function BlogPost11() {
  return (
    <div className="flex max-w-3xl mx-auto">
      <article className="prose prose-sky">
        <ArticleHeader
          date="May 16, 2025"
          readTime="3 min read"
          authorName="Dermot Doyle"
          authorNameInitials="DD"
          authorAvatar="/assets/avatars/dermot.jpg"
          authorDescription="Dynaccurate CEO"
        >
          <h1>How we are gathering our data</h1>
        </ArticleHeader>

        <div className="not-prose overflow-hidden rounded-lg border">
          <AspectRatio ratio={16 / 9} className="bg-muted">
            <Image
              src="/assets/blog/gathering-data.jpg"
              alt="post cover image"
              fill
              className="object-cover transition-all hover:scale-105 duration-300"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </AspectRatio>
        </div>

        <p>
          In our execution of the MDIP project, we us a mixture of approaches and tools, 
          both technical and legal. We can divide these approaches into three headings. 
        </p>

        <h4>Identification: </h4>
        <ol>
          <li>Identify likely holders of medications data.</li>
          <li>Review websites for publicly available data.</li>
          <li>Write and formally request under Directives 2019/1024 and 2014/25/EU.</li>
          <li>Draw down existing data records where available.</li>
        </ol>

        <h4>Processing: </h4>
        <ol>
          <li>Create parsers to ingest each record into a database in a common format.</li>
          <li>Write sources to Blockchain.</li>
          <li>Match drugs to ATC codes.</li>
          <li>Match ATC codes to pharmacogenomic flags using AI technology in semantic interoperability.</li>
        </ol>

        <h4>Publishing: </h4>
        <ol>
          <li>Create the online database for end-user queries.</li>
          <li>Publish the database of medications with known pharmacogenomic flags.</li>
          <li>Publish artefacts and findings from the project.</li>
        </ol>

        <h2>Holders of medications data</h2>
        <p>
          There are two main public sector entities that hold the relevant medications data &ndash; Medications 
          Regulators and Health Interoperability organisations. All regulators in the European Union have 
          a searchable database, but this feature is only useful for a direct lookup. More importantly are 
          published data extracts, some of which are posted on a regular basis, and some of which are directly 
          downloadable as search results from the searchable database GUI.  
        </p>

        <h2>Publicly available data &ndash; formats and structures </h2>
        <p>
          For data downloads, of those public bodies which provide downloadable documents, they are typically 
          either a hyperlink on a website page, or as mentioned above, extracted as search results from the 
          online searchable database. However, in some cases, a workaround is needed to extract the full 
          database from a GUI, such as using a special prompt, or applying a very broad filter value. When 
          the data is available for download, it&#39;s typically a .csv file or other excel compatible file.  
        </p>
        <p>
          The more sophisticated organisations provide an API that gives the largest amount of information, 
          and this is the best tooling for interoperability, although an end user must be able to work with an API.   
        </p>
        <p>
          Still others do a &#39;Database Dump&#39; which will be several files corresponding to the database content. 
          This issue with this approach is that the files have to be reconstituted, often with special knowledge 
          of the database data model, and this is very tedious and requires expert abilities.     
        </p>

        <h2>Directives 2019/1024 and 2014/25/EU</h2>
        <p>
          For stakeholders who wish to obtain data held by a ministry, agency, university or other publicly 
          funded body, the above Directives are powerful tools to achieve this. Directive (EU) 2019/1024 (also 
          known as the Open Data Directive) compels a public body to provide data that they hold on request. 
          It covers:     
        </p>
        <p>
          (i) Governmental authorities governed by public law whose purposes are to attain a general public interest, 
          has a legal personality and is financed for the most part by a governmental authority, are subject to management 
          supervision by those authorities or whose board is state dominated or     
        </p>
        <p>
          (ii) Is active in high value public tender work (as defined in Directive 2014/25/EU). A university is to be 
          regarded as a public body for the purposes of the Directive and associated implementing laws around the various 
          member states.     
        </p>
        <p>
          Requests made under these Directives need to be acknowledged and actioned within 20 working days, with an 
          additional 20 working days for complex requests. There are only limited criteria under which an authority 
          can refuse such requests.    
        </p>
        <p>
          For the purposes of our project, we currently believe there&#39;s no credible grounds for a public authority 
          to withhold an index of medications, given that no personal data captured.    
        </p>

        <h2>Processing tools</h2>
        <p>We use a mixture of technical tools for processing the data. These are:</p>
        <ol>
          <li>
            Creating parsers to ingest each record into a database in a common format. 
            These have to be created per record received. 
          </li>
          <li>
            Writing sources to Blockchain. We use Microsoft Azure Blockchains services to achieve this. 
            This is a demonstrator approach to display &ndash; primarily to public bodies &ndash; how to achieve 
            provenance and immutability regarding medications data. This can be both a quality control 
            approach, as well as security approach, as compromised medications data can and does 
            impact medical care.  
          </li>
          <li>
            Matching drugs to ATC codes. This is achieved using DyMap, a proprietary system developed by 
            Dynaccurate for large scale medications mappings. 
          </li>
          <li>
            Match ATC codes to pharmacogenomic flags using AI technology in semantic interoperability. Again 
            we use DyMap for this task, however, we only prepare the mappings. The actual confirmation for 
            mappings &ndash; i.e. confirming which drugs have pharmacogenomic flags &ndash; is carried out by our 
            Canadian partner Pillcheck. 
          </li>
        </ol>

        <h2>Publication</h2>
        <p>The final part of our project will be to publish the collated data in an online database available here 
          at <a href="https://www.mdip.eu/" target="_blank" rel="noopener noreferrer">www.mdip.eu</a>. The website will be fully update at that point, hosting the database GUI, data artefacts 
          gathered and a project report. A good part of the effort in this involves building the database and GUI, 
          which &ndash; along with developing parsers &ndash; takes up most of our development time. 
        </p>

      </article>
    </div>
  );
}
