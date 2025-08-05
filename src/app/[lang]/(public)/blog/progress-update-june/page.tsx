import { AspectRatio } from "@/components/ui/aspect-ratio";
import type { Metadata } from "next";
import Image from "next/image";
import { ArticleHeader } from "../article-header";

export function generateMetadata(): Metadata {
  return {
    title: "Progress Update June",
    description: "I’m particularly proud of how smoothly our MDIP project has been progressing. As of June 2025 we...",
  };
}

export default function BlogPost13() {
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
          <h1>Progress Update June</h1>
        </ArticleHeader>
        <p>
          I&rsquo;m particularly proud of how smoothly our MDIP project has 
          been progressing. As of June 2025 we have received over two-thirds 
          of the medications data in scope of our project, and we&rsquo;ve successfully 
          uploaded these to our database. We have also begun the preliminary 
          matching of our medications indexes to known pharmacogenomic flags, 
          and the results are quite impressive so far.
        </p>
        <div className="not-prose overflow-hidden rounded-lg border">
          <AspectRatio ratio={16 / 9} className="bg-muted">
            <Image
              src="/assets/blog/progress-update-june.jpg"
              alt="post cover image"
              fill
              className="object-cover transition-all hover:scale-105 duration-300"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </AspectRatio>
        </div>
        <ul>
          <li>Ingested medications indexes from medications regulators: 21</li>
          <li>Total number of medications held in database as of June 2025: 530,812</li>
          <li>Total number of PGx linked medications: 147,331</li>
        </ul>
        <p>
          Interesting findings so far:
        </p>
        <ul>
          <li>
            Although over half a million medications are now present in the system, many medications are sold across multiple countries, so national medications indexes hold many of the same drugs. We have not yet calculated the number of unique medications by name.
          </li>
          <li>
            There is wide variety in the numbers of listed medications per market. Many countries in Europe list fewer than 10,000 medications (Ireland, Luxembourg, Malta, Croatia and Estonia are examples), while other countries have greater than 40,000 medications listed (Hungary, Slovakia, Belgium and the Czech Republic)
          </li>
          <li>
            Most countries in scope provide data extracts relatively conveniently, although significant work is necessary to ingest them to a single database.
          </li>
          <li>
            Approximately half of EU regulatory bodies responded back to requests, although of the remainder who did not respond, data was already published online. 7 countries were contacted a second time, either for insufficient data or no data, for which we await a response.
          </li>
        </ul>
        <p>
          Work continues to progress on our final website and searchable database as we enter the final phase of the project.
        </p>
      </article>
    </div>
  );
}
