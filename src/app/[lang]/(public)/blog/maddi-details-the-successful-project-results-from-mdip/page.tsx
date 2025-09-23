import { AspectRatio } from "@/components/ui/aspect-ratio";
import type { Metadata } from "next";
import { ArticleHeader } from "../article-header";

export function generateMetadata(): Metadata {
  return {
    title:
      "Blog - Maddi details the successful project results from MDIP | MDIP",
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
          <h1>Maddi details the successful project results from MDIP</h1>
        </ArticleHeader>

        <div className="not-prose overflow-hidden rounded-lg border">
          <AspectRatio ratio={16 / 9} className="bg-muted">
            <iframe
              src="https://player.vimeo.com/video/1115179807?title=0&amp;byline=0&amp;portrait=0&amp;badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479"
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
