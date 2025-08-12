import { AspectRatio } from "@/components/ui/aspect-ratio";
import type { Metadata } from "next";
import Image from "next/image";
import { ArticleHeader } from "../article-header";

export function generateMetadata(): Metadata {
  return {
    title: "Genome Sequencing and Personal Health",
    description: "Really great video here on genome sequencing here from the Journal of the American Medical Association...",
  };
}

export default function BlogPost12() {
  return (
    <div className="flex max-w-3xl mx-auto">
      <article className="prose prose-sky">
        <ArticleHeader
          date="Jun 13, 2025"
          readTime="1 min read"
          authorName="Dermot Doyle"
          authorNameInitials="DD"
          authorAvatar="/assets/avatars/dermot.jpg"
          authorDescription="Dynaccurate CEO"
        >
          <h1>Genome Sequencing and Personal Health</h1>
        </ArticleHeader>

        <div className="not-prose overflow-hidden rounded-lg border">
          <AspectRatio ratio={16 / 9} className="bg-muted">
            <Image
              src="/assets/blog/genome-sequencing.jpg"
              alt="post cover image"
              fill
              className="object-cover transition-all hover:scale-105 duration-300"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </AspectRatio>
        </div>
        <p>
          Really great video here on genome sequencing here from the Journal of the American 
          Medical Association (JAMA) learning network. Genome sequencing can help diagnose 
          patients with rare diseases and unexplained diseases, but many patients can’t access 
          this genetic test. Approximately 30-40% of patients who undergo genome sequencing 
          receive a diagnosis. But even those patients who don’t receive a diagnosis immediately, 
          can benefit from future research which may later provide answers.
        </p>
        <p>Video:&nbsp;
          <a
              href="https://edhub.ama-assn.org/jn-learning/video-player/18958191?utm_source=postup_jn&utm_medium=email&utm_campaign=article_alert-jama&utm_content=olf&utm_term=031925"
              target="_blank"
              rel="noopener noreferrer"
            >
            https://lnkd.in/eMZFx9XU
          </a>
        </p>
      </article>
    </div>
  );
}
