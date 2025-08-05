import { AspectRatio } from "@/components/ui/aspect-ratio";
import type { Metadata } from "next";
import Image from "next/image";
import { ArticleHeader } from "../article-header";

export function generateMetadata(): Metadata {
  return {
    title: "Video: Adverse Drug Reactions",
    description: "Learn more about ADRS in a short video presentation by MADDI.",
  };
}

export default function BlogPost18() {
  return (
    <div className="flex max-w-3xl mx-auto">
      <article className="prose prose-sky">
        <ArticleHeader
          date="Jul 10, 2025"
          readTime="1 min read"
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
              src="https://video.wixstatic.com/video/0a4725_2a3fd0a1fdc64c6e8b1d1cae606d6c31/1080p/mp4/file.mp4"
              allowFullScreen
              className="w-full h-full"
            />
          </AspectRatio>
        </div>
        <p>
          Learn more about ADRS in a short video presentation by MADDI.
        </p>
      </article>
    </div>
  );
}
