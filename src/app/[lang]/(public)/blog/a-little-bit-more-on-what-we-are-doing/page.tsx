import { AspectRatio } from "@/components/ui/aspect-ratio";
import Image from "next/image";

export default function BlogPost6() {
  return (
    <div className="flex max-w-2xl mx-auto">
      <article className="prose prose-sky">
        <h1>A little bit more on what we are doing...</h1>

        <div className="not-prose overflow-hidden rounded-lg border">
          <AspectRatio ratio={16 / 9} className="bg-muted">
            <Image
              src="/assets/blog/meeting.jpg"
              alt="post cover image"
              fill
              className="object-cover transition-all hover:scale-105 duration-300"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </AspectRatio>
        </div>
        <p>
          Check out our latest section of the website, where we discuss
          pharmacogenomics and how it can impact the type of medications you
          take.
        </p>
        <p>
          If you want to know a little bit more about what we are doing,
          specifically the technologies in scope and why, check out our latest
          website update{" "}
          <a
            href="/technologies/"
            target="_blank"
            rel="noopener noreferrer"
          >
            here
          </a>
          .
        </p>
      </article>
    </div>
  );
}
