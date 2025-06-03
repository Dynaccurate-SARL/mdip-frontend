import { AspectRatio } from "@/components/ui/aspect-ratio";
import type { Metadata } from "next";
import Image from "next/image";
import { ArticleHeader } from "../article-header";

export function generateMetadata(): Metadata {
  return {
    title: "Blog - The human costs of non-interoperable data",
    description: "The human costs of non-interoperable data",
  };
}

export default function BlogPost10() {
  return (
    <div className="flex max-w-3xl mx-auto">
      <article className="prose prose-sky">
        <ArticleHeader
          date="May 8, 2025"
          readTime="1 min read"
          authorName="Dermot Doyle"
          authorNameInitials="DD"
          authorAvatar="/assets/avatars/dermot.jpg"
          authorDescription="Dynaccurate CEO"
        >
          <h1>The human costs of non-interoperable data</h1>
        </ArticleHeader>

        <div className="not-prose overflow-hidden rounded-lg border">
          <AspectRatio ratio={16 / 9} className="bg-muted">
            <Image
              src="/assets/blog/human-costs.jpg"
              alt="post cover image"
              fill
              className="object-cover transition-all hover:scale-105 duration-300"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </AspectRatio>
        </div>

        <p>
          Check out our latest article on this serious issue here: <br />
          <a href="https://www.linkedin.com/feed/update/urn:li:activity:7326248146815049728" target="_blank" rel="noopener noreferrer">
            https://www.linkedin.com/feed/update/urn:li:activity:7326248146815049728
          </a>
        </p>

      </article>
    </div>
  );
}
