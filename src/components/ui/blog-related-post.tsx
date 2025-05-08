"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { BlogPostPreview, BlogPostProps } from "./blog-post";

export default function RelatedPost({ posts }: { posts: BlogPostProps[] }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  function scroll(direction: "left" | "right"): void {
    if (!scrollRef.current) return;
    if (direction === "left")
      scrollRef.current.scrollBy({
        left: -30,
        behavior: "auto",
      });
    if (direction === "right")
      scrollRef.current.scrollBy({
        left: 30,
        behavior: "auto",
      });
  }

  function startScrolling(direction: "left" | "right"): void {
    scroll(direction); // ação imediata

    intervalRef.current = setInterval(function () {
      scroll(direction);
    }, 30);
  }

  function stopScrolling(): void {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }

  return (
    <div className="mb-12">
      <h2 className="text-2xl font-bold text-center text-sky-600 mb-6">
        Catch up on our latest posts
      </h2>

      <div>
        <div className="flex">
          <div className="flex items-center">
            <button
              onMouseDown={function () {
                startScrolling("left");
              }}
              onMouseUp={stopScrolling}
              onMouseLeave={stopScrolling}
              onTouchStart={function () {
                startScrolling("left");
              }}
              onTouchEnd={stopScrolling}
              aria-label="Scroll left"
              className="h-full rounded hover:bg-foreground/10"
            >
              <ChevronLeft className="h-10 w-10" />
            </button>
          </div>
          <div
            ref={scrollRef}
            className="flex overflow-x-hidden pb-4 px-4 space-x-4 snap-x"
          >
            {posts.map((post) => (
              <BlogPostPreview
                key={post.href}
                href={post.href}
                title={post.title}
                description={post.description}
                date={post.date}
                readTime={post.readTime}
                imageSrc={post.imageSrc}
              />
            ))}
          </div>
          <div className="flex items-center">
            <button
              onMouseDown={function () {
                startScrolling("right");
              }}
              onMouseUp={stopScrolling}
              onMouseLeave={stopScrolling}
              onTouchStart={function () {
                startScrolling("right");
              }}
              onTouchEnd={stopScrolling}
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
