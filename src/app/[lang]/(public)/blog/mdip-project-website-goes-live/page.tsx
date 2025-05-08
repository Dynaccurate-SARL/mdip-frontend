import { AspectRatio } from "@/components/ui/aspect-ratio";
import Image from "next/image";

export default function BlogPost2() {
  return (
    <div className="flex max-w-2xl mx-auto">
      <article className="prose prose-sky">
        <h1>MDIP Project Website goes live!</h1>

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
