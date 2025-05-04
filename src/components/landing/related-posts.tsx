"use client";

import { Card, CardFooter, CardHeader } from "@/components/ui/card";
import { Heart, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";

interface RelatedPost {
  id: number;
  title: string;
  likes: number;
  image: string;
}

export default function RelatedPosts({ posts }: { posts: RelatedPost[] }) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({
        left: -320,
        behavior: "smooth",
      });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({
        left: 320,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="mb-12">
      <h2 className="text-2xl font-bold text-center text-sky-600 mb-6">
        Catch up on our latest posts
      </h2>

      <div>
        <div className="flex">
          <div className="flex items-center">
            <button
              onClick={scrollLeft}
              aria-label="Scroll left"
              className="h-full rounded hover:bg-foreground/10"
            >
              <ChevronLeft className="h-10 w-10" />
            </button>
          </div>
          <div
            ref={scrollContainerRef}
            className="flex overflow-x-hidden pb-4 px-4 space-x-4 snap-x"
          >
            {posts.map((post) => (
              <div
                key={post.id}
                className="snap-start flex-none w-[280px] md:w-[320px]"
              >
                <Link href={`/blog/${post.id}`}>
                  <Card className="h-full flex flex-col overflow-hidden justify-between py-0">
                    <div className="aspect-video relative bg-muted">
                      <img
                        src={post.image || "/placeholder.svg"}
                        alt={post.title}
                        className="aspect-video object-fill"
                      />
                    </div>
                    <CardHeader className="pb-2">
                      <h3 className="text-base font-bold line-clamp-2">
                        {post.title}
                      </h3>
                    </CardHeader>
                    <CardFooter className="p-3 px-4 border-t [.border-t]:pt-3">
                      <div className="flex items-center text-muted-foreground">
                        <Heart className="w-4 h-4 mr-1 fill-rose-500 text-rose-500" />
                        <span>{post.likes}</span>
                      </div>
                    </CardFooter>
                  </Card>
                </Link>
              </div>
            ))}
          </div>
          <div className="flex items-center">
            <button
              onClick={scrollRight}
              aria-label="Scroll right"
              className="h-full rounded hover:bg-foreground/10"
            >
              <ChevronRight className="h-10 w-10" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
