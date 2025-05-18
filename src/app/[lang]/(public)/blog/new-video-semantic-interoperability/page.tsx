import { AspectRatio } from "@/components/ui/aspect-ratio";
import type { Metadata } from "next";
import { ArticleHeader } from "../article-header";

export function generateMetadata(): Metadata {
  return {
    title: "Blog - New Video! Semantic Interoperability | MDID",
    description: "New Video! Semantic Interoperability",
  };
}

export default function BlogPost7() {
  return (
    <div className="flex max-w-3xl mx-auto">
      <article className="prose prose-sky">
        <ArticleHeader
          date="Apr 10, 2025"
          readTime="1 min read"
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
              src="https://video.wixstatic.com/video/0a4725_92581ba9c5df4ef49f27e10c51ea4f68/1080p/mp4/file.mp4"
              allowFullScreen
              className="w-full h-full"
            />
          </AspectRatio>
        </div>
      </article>
    </div>
  );
}
