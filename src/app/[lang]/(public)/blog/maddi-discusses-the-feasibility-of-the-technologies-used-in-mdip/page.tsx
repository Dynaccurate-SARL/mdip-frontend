import { AspectRatio } from "@/components/ui/aspect-ratio";
import type { Metadata } from "next";
import { ArticleHeader } from "../article-header";

export function generateMetadata(): Metadata {
  return {
    title:
      "Blog - Maddi discusses the feasibility of the technologies used in MDIP | MDIP",
    description: "",
  };
}

export default function BlogPost5() {
  return (
    <div className="flex max-w-3xl mx-auto">
      <article className="prose prose-sky pb-16">
        <ArticleHeader
          date="Apr 3, 2025"
          authorName="Dermot Doyle"
          authorNameInitials="DD"
          authorAvatar="/assets/avatars/dermot.jpg"
          authorDescription="Dynaccurate CEO"
        >
          <h1>
            Maddi discusses the feasibility of the technologies used in MDIP
          </h1>
        </ArticleHeader>

        <div className="not-prose overflow-hidden rounded-lg border">
          <AspectRatio ratio={16 / 9} className="bg-muted">
            <iframe
              src="/assets/videos/mdip-technology-feasibility.mp4"
              allowFullScreen
              className="w-full h-full"
            />
          </AspectRatio>
        </div>
      </article>
    </div>
  );
}
