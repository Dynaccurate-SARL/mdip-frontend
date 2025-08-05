import { AspectRatio } from "@/components/ui/aspect-ratio";
import type { Metadata } from "next";
import Image from "next/image";
import { ArticleHeader } from "../article-header";

export function generateMetadata(): Metadata {
  return {
    title: "Maddi - the MDIP Digital Avatar!",
    description: "Introducing Maddi - the MDIP Digital Avatar! Our newest member of the team, she will be narrating our future videos!",
  };
}

export default function BlogPost14() {
  return (
    <div className="flex max-w-3xl mx-auto">
      <article className="prose prose-sky">
        <ArticleHeader
          date="Jun 26, 2025"
          readTime="1 min read"
          authorName="Dermot Doyle"
          authorNameInitials="DD"
          authorAvatar="/assets/avatars/dermot.jpg"
          authorDescription="Dynaccurate CEO"
        >
          <h1>Maddi - the MDIP Digital Avatar!</h1>
        </ArticleHeader>
        <div className="not-prose overflow-hidden rounded-lg border">
          <AspectRatio ratio={16 / 9} className="bg-muted">
            <iframe
              src="https://video.wixstatic.com/video/0a4725_1b0ece3cb4024f94a05a90b853c0fff9/1080p/mp4/file.mp4"
              allowFullScreen
              className="w-full h-full"
            />
          </AspectRatio>
        </div>
        <p>
          Introducing Maddi - the MDIP Digital Avatar! Our newest member of the team, 
          she will be narrating our future videos!
        </p>
      </article>
    </div>
  );
}
