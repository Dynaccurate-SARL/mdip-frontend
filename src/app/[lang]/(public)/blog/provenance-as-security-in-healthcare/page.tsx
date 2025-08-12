import { AspectRatio } from "@/components/ui/aspect-ratio";
import type { Metadata } from "next";
import Image from "next/image";
import { ArticleHeader } from "../article-header";

export function generateMetadata(): Metadata {
  return {
    title: "Provenance as Security in Healthcare",
    description: "Why securing cascade systems will be crucial to our future health services. Another article on relating...",
  };
}

export default function BlogPost15() {
  return (
    <div className="flex max-w-3xl mx-auto">
      <article className="prose prose-sky">
        <ArticleHeader
          date="Jun 30, 2025"
          readTime="1 min read"
          authorName="Dermot Doyle"
          authorNameInitials="DD"
          authorAvatar="/assets/avatars/dermot.jpg"
          authorDescription="Dynaccurate CEO"
        >
          <h1>Provenance as Security in Healthcare</h1>
        </ArticleHeader>
        <div className="not-prose overflow-hidden rounded-lg border">
          <AspectRatio ratio={16 / 9} className="bg-muted">
            <Image
              src="/assets/blog/provenance.jpg"
              alt="post cover image"
              fill
              className="object-cover transition-all hover:scale-105 duration-300"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </AspectRatio>
        </div>
        <p>
          Why securing cascade systems will be crucial to our future health services.
        </p>
        <p>
          Another article on relating to the objective of the Medications Data 
          Interoperability Project (MDIP). This time I write about how provenance 
          of data from cascading systems is vulnerability in national healthcare.
        </p>
        <p>
          <a
              href="https://www.linkedin.com/pulse/provenance-security-healthcare-dermot-doyle-omnne/"
              target="_blank"
              rel="noopener noreferrer"
            >
            Provenance as Security in Healthcare | LinkedIn
          </a>
        </p>
      </article>
    </div>
  );
}
