import type { Metadata } from "next";
import { BlogPostPreview } from "@/components/ui/blog-post";
import { mdipBlogArticles } from "./articles";

export function generateMetadata(): Metadata {
  return {
    title: "Blog | MDID",
    description: "Blog posts about the MDIP project.",
  };
}

export default function BlogPage() {
  return (
    <>
      <h1 className="text-4xl mx-auto font-bold mb-12 text-sky-500">Blog</h1>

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
    </>
  );
}
