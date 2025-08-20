import { AspectRatio } from "@/components/ui/aspect-ratio";
import type { Metadata } from "next";
import Image from "next/image";
import { ArticleHeader } from "../article-header";

export function generateMetadata(): Metadata {
  return {
    title: "Blog - MDIP Project Website goes live! | MDIP",
    description: "MDIP Project Website goes live!",
  };
}

export default function BlogPost2() {
  return (
    <div className="flex max-w-3xl mx-auto">
      <article className="prose prose-sky">
        <ArticleHeader
          date="Mar 7, 2025"
          readTime="1 min read"
          authorName="Dermot Doyle"
          authorNameInitials="DD"
          authorAvatar="/assets/avatars/dermot.jpg"
          authorDescription="Dynaccurate CEO"
        >
          <h1>MDIP Project Website goes live!</h1>
        </ArticleHeader>

        <div className="not-prose overflow-hidden rounded-lg border">
          <AspectRatio ratio={16 / 9} className="bg-muted">
            <Image
              src="/assets/blog/mdip-screenshot.jpg"
              alt="post cover image"
              fill
              className="object-cover transition-all hover:scale-105 duration-300"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </AspectRatio>
        </div>
        <p>
          Delighted to have kicked-off our NGI Sargasso project with our new
          project website. Behind the scenes we're already gathering lots of
          medications data from across the EU, Canada, UK and USA, all of which
          will be uploaded to our platform, along with pharmacogenomic
          information from our partners: @pillcheck! @Veronika Litinski
          @NGISargasso @luxinnovation #NGISargasso #InternetOfHumans
        </p>
      </article>
    </div>
  );
}
