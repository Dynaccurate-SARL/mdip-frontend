import type { Metadata } from "next";
import { BlogPostPreview } from "@/components/ui/blog-post";
import { mdipBlogArticles } from "./articles";

export function generateMetadata(): Metadata {
  return {
    title: "Blog | MDIP",
    description: "Blog posts about the MDIP project.",
  };
}

export default function BlogPage() {
  return (
    <>
      <section className="my-8 p-6 w-full bg-white/85 shadow-md items-center">
        <div className="container">
          <h2 className="text-xl md:text-2xl lg:text-2xl text-sky-500 font-semibold mt-2 mb-6">Blog</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mdipBlogArticles.map((post) => (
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
        </div>

      </section>
    </>
  );
}
