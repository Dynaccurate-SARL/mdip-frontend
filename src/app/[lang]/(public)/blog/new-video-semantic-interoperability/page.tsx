import { AspectRatio } from "@/components/ui/aspect-ratio";
import type { Metadata } from "next";
import { ArticleHeader } from "../article-header";

export function generateMetadata(): Metadata {
  return {
    title: "Blog - New Video! Semantic Interoperability | MDIP",
    description: "New Video! Semantic Interoperability",
  };
}

export default function BlogPost7() {
  return (
    <div className="flex max-w-3xl mx-auto">
      <article className="prose prose-sky pb-16">
        <ArticleHeader
          date="Apr 10, 2025"
          authorName="Dermot Doyle"
          authorNameInitials="DD"
          authorAvatar="/assets/avatars/dermot.jpg"
          authorDescription="Dynaccurate CEO"
        >
          <h1 className="text-sky-500 font-semibold mt-2 mb-4">
            New Video!: Semantic Interoperability
          </h1>
        </ArticleHeader>
        <p>
          Another video in our series. This week, we look at Semantic
          Interoperability. In order to find medications which may have
          pharmacogenomic impacts, we need to be able to find which medications
          have the same active ingredients. This is not easy unless you achieve
          Semantic Interoperability. In this video, we explain what Semantic
          Interoperability is.
        </p>
        <div className="not-prose overflow-hidden rounded-lg border">
          <AspectRatio ratio={16 / 9} className="bg-muted">
            <iframe
              src="https://player.vimeo.com/video/1115189062?title=0&amp;byline=0&amp;portrait=0&amp;badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479"
              allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
              className="w-full h-full"
              title="mdip-technology-feasibility"
            ></iframe>
          </AspectRatio>
        </div>
      </article>
    </div>
  );
}
