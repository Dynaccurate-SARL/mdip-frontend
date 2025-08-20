import { AspectRatio } from "@/components/ui/aspect-ratio";
import type { Metadata } from "next";
import { ArticleHeader } from "../article-header";

export function generateMetadata(): Metadata {
  return {
    title: "Blog | MDIP",
    description: "Blog posts about the MDIP project.",
  };
}

export default function BlogPost5() {
  return (
    <div className="flex max-w-3xl mx-auto">
      <article className="prose prose-sky">
        <ArticleHeader
          date="Apr 3, 2025"
          readTime="1 min read"
          authorName="Dermot Doyle"
          authorNameInitials="DD"
          authorAvatar="/assets/avatars/dermot.jpg"
          authorDescription="Dynaccurate CEO"
        >
          <h1>Video: What is Pharmacogenomics?</h1>
        </ArticleHeader>

        <div className="not-prose overflow-hidden rounded-lg border">
          <AspectRatio ratio={16 / 9} className="bg-muted">
            <iframe
              src="https://video.wixstatic.com/video/0a4725_068c91dd8ebb4c28a6039e4e1493a756/1080p/mp4/file.mp4"
              allowFullScreen
              className="w-full h-full"
            />
          </AspectRatio>
        </div>
        <div>
          <p>
            Check out our latest section of the website, where we discuss
            pharmacogenomics and how it can impact the type of medications you
            take.
          </p>
          <p>
            A quick video under 3 minutes to get you up to speed on what is
            Pharmacogenomics. This is a companion video to our longer article
            here:{" "}
            <a
              href="/pharmacogenomics"
              target="_blank"
              rel="noopener noreferrer"
            >
              Pharmacogenomics | MDIP
            </a>
          </p>
          <div className="aspect-w-16 aspect-h-9"></div>
        </div>
      </article>
    </div>
  );
}
