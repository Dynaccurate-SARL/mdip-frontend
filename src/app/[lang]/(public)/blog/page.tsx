import {
  BlogPostPreview,
  BlogPostProps,
} from "@/components/ui/blog-post";

export const mdipBlogPosts: BlogPostProps[] = [
  {
    href: "/blog/semantic-interoperability-in-health-ai",
    title: "Semantic Interoperability in Health AI",
    description: "So this article will be a very high level tutorial to...",
    date: "Apr 17",
    readTime: "4 min read",
    imageSrc: "/assets/blog/semantic1a.jpg",
  },
  {
    href: "/blog/and-the-winner-is",
    title: "And the winner is...",
    description:
      "The Czech State Institute for Drug Control ( STÁTNÍ ÚSTAV PRO KONTROLU LÉČIV ) for being the ...",
    date: "Apr 16",
    readTime: "1 min read",
    imageSrc: "/assets/blog/pills.jpg",
  },
  {
    href: "/blog/new-video-semantic-interoperability",
    title: "New Video!: Semantic Interoperability",
    description:
      "Another video in our series. This week, we look at Semantic Interoperability. In order to find medications which may have ...",
    date: "Apr 10",
    readTime: "1 min read",
    imageSrc: "/assets/blog/inter.png",
  },
  {
    href: "/blog/a-little-bit-more-on-what-we-are-doing",
    title: "A little bit more on what we are doing...",
    description:
      "If you want to know a little bit more about what we are doing, specifically the technologies in...",
    date: "Apr 9",
    readTime: "1 min read",
    imageSrc: "/assets/blog/doing.jpg",
  },
  {
    href: "/blog/video-what-is-pharmacogenomics",
    title: "Video: What is Pharmacogenomics?",
    description:
      "A quick video under 3 minutes to get you up to speed on what is Pharmacogenomics. This is a...",
    date: "Apr 3",
    readTime: "1 min read",
    imageSrc: "/assets/blog/pharmaco.jpg",
  },
  {
    href: "/blog/speaking-about-mdip-at-the-luxembourg-european-digital-health-conference-2025",
    title:
      "Speaking about MDIP at the Luxembourg European Digital Health Conference 2025",
    description:
      "It was a great to be able to introduce our MDIP project and the support we have from NGI...",
    date: "Apr 1",
    readTime: "1 min read",
    imageSrc: "/assets/blog/conference.jpg",
  },
  {
    href: "/blog/mdip-project-website-goes-live",
    title: "MDIP Project Website goes live!",
    description:
      "www.mdip.eu Delighted to have kicked-off our NGI Sargasso project with our new project...",
    date: "Mar 7",
    readTime: "1 min read",
    imageSrc: "/assets/blog/screenshot.png",
  },
  {
    href: "/blog/dynaccurate-and-pillcheck-begin-work-on-mdip-project",
    title: "Dynaccurate and Pillcheck begin work on MDIP project",
    description:
      "MDIP: Medications Data Interoperability Project The Medications Data Interoperability...",
    date: "Mar 7",
    readTime: "1 min read",
    imageSrc: "/assets/blog/illustration.png",
  },
];

export default function BlogPage() {
  return (
    <>
      <h1 className="text-4xl mx-auto font-bold mb-12 text-sky-500">Blog</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {mdipBlogPosts.map((post) => (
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
