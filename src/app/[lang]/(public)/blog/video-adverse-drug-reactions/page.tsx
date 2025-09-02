import { AspectRatio } from "@/components/ui/aspect-ratio";
import type { Metadata } from "next";
import { ArticleHeader } from "../article-header";

export function generateMetadata(): Metadata {
  return {
    title: "Blog - Video: Adverse Drug Reactions | MDIP",
    description:
      "Learn more about ADRS in a short video presentation by MADDI.",
  };
}

export default function BlogPost18() {
  return (
    <div className="flex max-w-3xl mx-auto">
      <article className="prose prose-sky pb-16">
        <ArticleHeader
          date="Jul 10, 2025"
          authorName="Dermot Doyle"
          authorNameInitials="DD"
          authorAvatar="/assets/avatars/dermot.jpg"
          authorDescription="Dynaccurate CEO"
        >
          <h1>Video: Adverse Drug Reactions</h1>
        </ArticleHeader>
        <div className="not-prose overflow-hidden rounded-lg border">
          <AspectRatio ratio={16 / 9} className="bg-muted">
            <iframe
              src="https://player.vimeo.com/video/1115181697?badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479"
              allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
              className="w-full h-full"
              title="mdip-technology-feasibility"
            ></iframe>
          </AspectRatio>
        </div>
        <p>Learn more about ADRS in a short video presentation by MADDI.</p>
      </article>
    </div>
  );
}
