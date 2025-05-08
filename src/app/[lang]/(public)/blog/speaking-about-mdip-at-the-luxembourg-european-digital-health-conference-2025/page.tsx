import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";

export default function BlogPost3() {
  return (
    <div className="flex max-w-2xl mx-auto">
      <article className="prose prose-sky">
        <h2 className="flex flex-col gap-2">
          Speaking about MDIP at the Luxembourg European Digital Health
          Conference 2025
          <Badge variant="outline">#europeandigitalhealthtechconference</Badge>
        </h2>

        <div className="not-prose overflow-hidden rounded-lg border">
          <AspectRatio ratio={16 / 9} className="bg-muted">
            <Image
              src="/assets/blog/dermot-in-conference.jpg"
              alt="post cover image"
              fill
              className="object-cover transition-all hover:scale-105 duration-300"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </AspectRatio>
        </div>
        <p>
          It was great to be able to introduce our MDIP project and the support
          we have from NGI Sargasso for this project. Looking forward to
          communicating more frequently in the future as we begin to grapple
          with the data interoperability!
        </p>
      </article>
    </div>
  );
}
