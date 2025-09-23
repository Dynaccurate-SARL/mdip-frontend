import { AspectRatio } from "@/components/ui/aspect-ratio";
import type { Metadata } from "next";
import { ArticleHeader } from "../article-header";

export function generateMetadata(): Metadata {
  return {
    title: "Video: Adverse Drug Reactions",
    description:
      "Learn more about ADRS in a short video presentation by MADDI.",
  };
}

export default function BlogPost18() {
  return (
    <div className="flex max-w-3xl mx-auto">
      <article className="prose prose-sky">
        <ArticleHeader
          date="Sep 23, 2025"
          readTime="1 min read"
          authorName="Dermot Doyle"
          authorNameInitials="DD"
          authorAvatar="/assets/avatars/dermot.jpg"
          authorDescription="Dynaccurate CEO"
        >
          <h1>Video: MDIP Final Video</h1>
        </ArticleHeader>
        <div className="not-prose overflow-hidden rounded-lg border">
          <AspectRatio ratio={16 / 9} className="bg-muted">
            <iframe
              src="https://player.vimeo.com/video/1121191423?h=33bd71a863"
              allowFullScreen
              className="w-full h-full"
            />
          </AspectRatio>
        </div>
        <p>
          Short tutorial video for those who want to use our project
          deliverables
        </p>
      </article>
    </div>
  );
}
