import { AspectRatio } from "@/components/ui/aspect-ratio";
import type { Metadata } from "next";
import Image from "next/image";
import { ArticleHeader } from "../article-header";

export function generateMetadata(): Metadata {
  return {
    title: "Adverse Drug Reactions",
    description: "Check out our new article on Adverse Drug Reactions. They are dangerous, difficult to manage and...",
  };
}

export default function BlogPost17() {
  return (
    <div className="flex max-w-3xl mx-auto">
      <article className="prose prose-sky">
        <ArticleHeader
          date="Jul 3, 2025"
          readTime="1 min read"
          authorName="Dermot Doyle"
          authorNameInitials="DD"
          authorAvatar="/assets/avatars/dermot.jpg"
          authorDescription="Dynaccurate CEO"
        >
        <h1>Adverse Drug Reactions</h1>
        </ArticleHeader>
        <div className="not-prose overflow-hidden rounded-lg border">
          <AspectRatio ratio={16 / 9} className="bg-muted">
            <Image
              src="/assets/blog/drug-reactions.jpg"
              alt="post cover image"
              fill
              className="object-cover transition-all hover:scale-105 duration-300"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </AspectRatio>
        </div>
        <p>
          Check out our new article on Adverse Drug Reactions. They are dangerous, 
          difficult to manage and on the rise.
          &nbsp;
          <a
            href="https://www.linkedin.com/pulse/what-adverse-drug-reactions-medications-data-interoperability--colke/"
            target="_blank"
            rel="noopener noreferrer"
          >
            https://www.linkedin.com/pulse/what-adverse-drug-reactions-medications-data-interoperability--colke
          </a>
        </p>
      </article>
    </div>
  );
}
