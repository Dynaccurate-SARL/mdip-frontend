import { AspectRatio } from "@/components/ui/aspect-ratio";
import type { Metadata } from "next";
import Image from "next/image";
import { ArticleHeader } from "../article-header";

export function generateMetadata(): Metadata {
  return {
    title: "Blockchain for resilience in Healthcare",
    description: "MADDI discusses resilience in Healthcare data and interoperability. This video demonstrates why we...",
  };
}

export default function BlogPost16() {
  return (
    <div className="flex max-w-3xl mx-auto">
      <article className="prose prose-sky">
        <ArticleHeader
          date="Jul 2, 2025"
          readTime="1 min read"
          authorName="Dermot Doyle"
          authorNameInitials="DD"
          authorAvatar="/assets/avatars/dermot.jpg"
          authorDescription="Dynaccurate CEO"
        >
        <h1>Blockchain for resilience in Healthcare</h1>
        </ArticleHeader>
        <div className="not-prose overflow-hidden rounded-lg border">
          <AspectRatio ratio={16 / 9} className="bg-muted">
            <iframe
              src="https://video.wixstatic.com/video/0a4725_bf584a506426455c9f62616f88af14b3/1080p/mp4/file.mp4"
              allowFullScreen
              className="w-full h-full"
            />
          </AspectRatio>
        </div>
        <p>
          MADDI discusses resilience in Healthcare data and interoperability. 
          This video demonstrates why we propose the use of Blockchain to provide 
          provenance to medications naming conventions.
        </p>
      </article>
    </div>
  );
}
