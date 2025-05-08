import BlogPostPreview from "@/components/ui/blog-post-preview";
import Link from "next/link";

export default function BlogPage() {

  const itemOuterStyle = "my-4 md:p-4 w-full md:max-w-1/2 lg:max-w-1/3";

  return (
    <>
      <section className="flex flex-col gap-y-4 my-8 p-6 w-full bg-white/85 shadow-md items-center">
        <div className="flex flex-col container gap-y-8">

          <h2 className="text-xl md:text-2xl lg:text-2xl text-sky-500 font-semibold mt-2 mb-4">
            Blog
          </h2>

          <div className="flex flex-wrap w-full">
            
            <div className={itemOuterStyle}>
              <Link href="/blog/semantic-interoperability-in-health-ai">
                <BlogPostPreview
                  title="Semantic Interoperability"
                  description="So this article will be a very high level tutorial to..."
                  date="Apr 17"
                  readTime="4 min read"
                  headerImage="/assets/blog/semantic1a.jpg"
                />
              </Link>
            </div>

            <div className={itemOuterStyle}>
              <Link href="/blog/and-the-winner-is">
                <BlogPostPreview
                  title='And the winner is...'
                  description="The Czech State Institute for Drug Control ( STÁTNÍ ÚSTAV PRO KONTROLU LÉČIV ) for being the ..."
                  date='Apr 16'
                  readTime="1 min read"
                  headerImage="/assets/blog/pills.jpg"
                />
              </Link>
            </div>

            <div className={itemOuterStyle}>
              <Link href="/blog/new-video-semantic-interoperability">
                <BlogPostPreview
                  date='Apr 10'
                  title='New Video!: Semantic Interoperability'
                  description="Another video in our series. This week, we look at Semantic Interoperability. In order to find medications which may have ..."
                  readTime="1 min read"
                  headerImage="/assets/blog/inter.png"
                />
              </Link>
            </div>

            <div className={itemOuterStyle}>
              <Link href="/blog/a-little-bit-more-on-what-we-are-doing">
                <BlogPostPreview
                  date='Apr 9'
                  title='A little bit more on what we are doing...'
                  description="If you want to know a little bit more about what we are doing, specifically the technologies in..."
                  readTime="1 min read"
                  headerImage="/assets/blog/doing.jpg"
                />
              </Link>
            </div>

            <div className={itemOuterStyle}>
              <Link href="/blog/video-what-is-pharmacogenomics">
                <BlogPostPreview
                  date='Apr 3'
                  title='Video: What is Pharmacogenomics?'
                  description="A quick video under 3 minutes to get you up to speed on what is Pharmacogenomics. This is a..."
                  readTime="1 min read"
                  headerImage="/assets/blog/pharmaco.jpg"
                />
              </Link>
            </div>

            <div className={itemOuterStyle}>
              <Link href="/blog/what-is-pharmacogenomics">
                <BlogPostPreview
                  date='Apr 2'
                  title='What is Pharmacogenomics?'
                  description="Check out our latest section of the website, where we discuss pharmacogenomics and how it can..."
                  readTime="1 min read"
                  headerImage="/assets/blog/pharmacogenomics.jpg"
                />
              </Link>
            </div>

            <div className={itemOuterStyle}>
              <Link href="/blog/speaking-about-mdip-at-the-luxembourg-european-digital-health-conference-2025">
                <BlogPostPreview
                  date='Apr 1'
                  title='Speaking about MDIP at the Luxembourg European Digital Health Conference 2025'
                  description="It was a great to be able to introduce our MDIP project and the support we have from NGI..."
                  readTime="1 min read"
                  headerImage="/assets/blog/conference.jpg"
                />
              </Link>
            </div>

            <div className={itemOuterStyle}>
              <Link href="/blog/mdip-project-website-goes-live">
                <BlogPostPreview
                  date='Mar 7'
                  title='MDIP Project Website goes live!'
                  description="www.mdip.eu Delighted to have kicked-off our NGI Sargasso project with our new project..."
                  readTime="1 min read"
                  headerImage="/assets/blog/screenshot.png"
                />
              </Link>
            </div>

            <div className={itemOuterStyle}>
              <Link href="/blog/dynaccurate-and-pillcheck-begin-work-on-mdip-project">
                <BlogPostPreview
                  date='Mar 7'
                  title='Dynaccurate and Pillcheck begin work on MDIP project'
                  description="MDIP: Medications Data Interoperability Project The Medications Data Interoperability..."
                  readTime="1 min read"
                  headerImage="/assets/blog/illustration.png"
                />
              </Link>
            </div>

          </div>

        </div>
      </section>
    </>
  );
}
