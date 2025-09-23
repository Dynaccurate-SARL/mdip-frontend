import { AspectRatio } from "@/components/ui/aspect-ratio";
import type { Metadata } from "next";
import { ArticleHeader } from "../article-header";

export function generateMetadata(): Metadata {
  return {
    title: "Blog - What is Pharmacogenomics? | MDIP",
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
          <h1>Video: What is Pharmacogenomics?</h1>
        </ArticleHeader>

        <div className="not-prose overflow-hidden rounded-lg border">
          <AspectRatio ratio={16 / 9} className="bg-muted">
            <iframe
              src="https://player.vimeo.com/video/1115184610?badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479"
              allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
              className="w-full h-full"
              title="mdip-technology-feasibility"
            ></iframe>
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
