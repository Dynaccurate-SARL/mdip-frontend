"use client";
import PostThumb from "@/components/ui/post-thumb";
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
              <PostThumb
                img={
                  <img
                    src="/assets/blog/semantic1a.jpg"
                    alt="Conference"
                  />
                }
                date='Apr 17 - 4 min read'
                title='Semantic Interoperability in Health AI'
                description="Dermot Doyle, CEO, Dynaccurate Introduction So this article will be a very high level tutorial to..."
              />
            </Link>
          </div>

          <div className={itemOuterStyle}>
            <Link href="/blog/and-the-winner-is">
              <PostThumb
                img={
                  <img
                    src="/assets/blog/pills.jpg"
                    alt="Conference"
                  />
                }
                date='Apr 16 - 1 min read'
                title='And the winner is...'
                description="The Czech State Institute for Drug Control ( STÁTNÍ ÚSTAV PRO KONTROLU LÉČIV ) for being the ..."
              />
            </Link>
          </div>

          <div className={itemOuterStyle}>
            <Link href="/blog/new-video-semantic-interoperability">
              <PostThumb
                img={
                  <img
                    src="/assets/blog/inter.png"
                    alt="Conference"
                  />
                }
                date='Apr 10 - 1 min read'
                title='New Video!: Semantic Interoperability'
                description="Another video in our series. This week, we look at Semantic Interoperability. In order to find medications which may have ..."
              />
            </Link>
          </div>

          <div className={itemOuterStyle}>
            <Link href="/blog/a-little-bit-more-on-what-we-are-doing">
              <PostThumb
                img={
                  <img
                    src="/assets/blog/doing.jpg"
                    alt="Conference"
                  />
                }
                date='Apr 9 - 1 min read'
                title='A little bit more on what we are doing...'
                description="If you want to know a little bit more about what we are doing, specifically the technologies in..."
              />
            </Link>
          </div>

          <div className={itemOuterStyle}>
            <Link href="/blog/video-what-is-pharmacogenomics">
              <PostThumb
                img={
                  <img
                    src="/assets/blog/pharmaco.jpg"
                    alt="Conference"
                  />
                }
                date='Apr 3 - 1 min read'
                title='Video: What is Pharmacogenomics?'
                description="A quick video under 3 minutes to get you up to speed on what is Pharmacogenomics. This is a..."
              />
            </Link>
          </div>

          <div className={itemOuterStyle}>
            <Link href="/blog/what-is-pharmacogenomics">
              <PostThumb
                img={
                  <img
                    src="/assets/blog/pharmacogenomics.jpg"
                    alt="Conference"
                  />
                }
                date='Apr 2 - 1 min read'
                title='What is Pharmacogenomics?'
                description="Check out our latest section of the website, where we discuss pharmacogenomics and how it can..."
              />
            </Link>
          </div>

          <div className={itemOuterStyle}>
            <Link href="/blog/speaking-about-mdip-at-the-luxembourg-european-digital-health-conference-2025">
              <PostThumb
                img={
                  <img
                    src="/assets/blog/conference.jpg"
                    alt="Conference"
                  />
                }
                date='Apr 1 - 1 min read'
                title='Speaking about MDIP at the Luxembourg European Digital Health Conference 2025'
                description="It was a great to be able to introduce our MDIP project and the support we have from NGI..."
              />
            </Link>
          </div>

          <div className={itemOuterStyle}>
            <Link href="/blog/mdip-project-website-goes-live">
              <PostThumb
                img={
                  <img
                    src="/assets/blog/screenshot.png"
                    alt="Conference"
                  />
                }
                date='Mar 7 - 1 min read'
                title='MDIP Project Website goes live!'
                description="www.mdip.eu Delighted to have kicked-off our NGI Sargasso project with our new project..."
              />
            </Link>
          </div>

          <div className={itemOuterStyle}>
            <Link href="/blog/dynaccurate-and-pillcheck-begin-work-on-mdip-project">
              <PostThumb
                img={
                  <img
                    src="/assets/blog/illustration.png"
                    alt="Conference"
                  />
                }
                date='Mar 7 - 1 min read'
                title='Dynaccurate and Pillcheck begin work on MDIP project'
                description="MDIP: Medications Data Interoperability Project The Medications Data Interoperability..."
              />
            </Link>
          </div>

        </div>


        </div>
      </section>
    </>
  );
}
