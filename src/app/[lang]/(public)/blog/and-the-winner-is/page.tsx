import { AspectRatio } from "@/components/ui/aspect-ratio";
import type { Metadata } from "next";
import Image from "next/image";
import { ArticleHeader } from "../article-header";

export function generateMetadata(): Metadata {
  return {
    title: "Blog - And the winner is... | MDIP",
    description: "And the winner is...",
  };
}

export default function BlogPost8() {
  return (
    <div className="flex max-w-3xl mx-auto">
      <article className="prose prose-sky">
        <ArticleHeader
          date="Apr 16, 2025"
          readTime="1 min read"
          authorName="Dermot Doyle"
          authorNameInitials="DD"
          authorAvatar="/assets/avatars/dermot.jpg"
          authorDescription="Dynaccurate CEO"
        >
          <h1>And the winner is...</h1>
        </ArticleHeader>

        <div className="not-prose overflow-hidden rounded-lg border">
          <AspectRatio ratio={16 / 9} className="bg-muted">
            <Image
              src="/assets/blog/pills.jpg"
              alt="post cover image"
              fill
              className="object-cover transition-all hover:scale-105 duration-300"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </AspectRatio>
        </div>
        <p>
          The Czech State Institute for Drug Control (
          <a
            href="https://sukl.gov.cz/"
            target="_blank"
            rel="noopener noreferrer"
          >
            STÁTNÍ ÚSTAV PRO KONTROLU LÉČIV
          </a>
          ) for being the first medicines agency within the EU to respond to our
          request for their local medications index :-D
        </p>
        <p>
          In fact the SUKL has a very mature Open Data portal where they share
          all of their extant medications data with the public.
        </p>
        <p>
          In a very professional and welcome email we received the following
          information:
        </p>
        <ul>
          <li>
            All Opendata published by State Institute for Drug Control is
            available here:{" "}
            <a
              href="https://opendata.sukl.cz/?q=katalog-otevrenych-dat"
              target="_blank"
              rel="noopener noreferrer"
            >
              https://opendata.sukl.cz/?q=katalog-otevrenych-dat
            </a>
          </li>
          <li>
            The data on medicines in csv format is available here:{" "}
            <a
              href="https://opendata.sukl.cz/?q=katalog/databaze-lecivych-pripravku-dlp"
              target="_blank"
              rel="noopener noreferrer"
            >
              https://opendata.sukl.cz/?q=katalog/databaze-lecivych-pripravku-dlp
            </a>
          </li>
          <li>
            An API that provides data in json format in the same scope as
            Opendata is available here:{" "}
            <a
              href="https://prehledy.sukl.cz/docs/?url=/dlp.api.json#/"
              target="_blank"
              rel="noopener noreferrer"
            >
              https://prehledy.sukl.cz/docs/?url=/dlp.api.json#/
            </a>
          </li>
        </ul>
        <p>
          Of course we know that across the European Union, different agencies
          have different levels of data maturity, but we can say that the above
          is showing a lot of best practices which we encourage.
        </p>
      </article>
    </div>
  );
}
