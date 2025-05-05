"use client";
import PostThumb from "@/components/ui/post-thumb";
import Link from "next/link";

export default function BlogPage() {

  const itemOuterStyle = "md:p-4 w-full md:max-w-1/2 lg:max-w-1/3";


  return (
    <>
    <section className="flex flex-col gap-y-4 mt-8 p-6 w-full bg-white/85 border shadow-md items-center">
      <div className="flex flex-col container gap-y-8">

        <h2 className="text-xl md:text-2xl lg:text-2xl text-sky-500 font-semibold mt-2 mb-4">
          Blog
        </h2>

        <div className="flex flex-wrap w-full">

          

          <div className={itemOuterStyle}>
            <Link href="/">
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
            <Link href="/">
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
            <Link href="/">
              <PostThumb
                img={
                  <img
                    src="/assets/blog/conference.jpg"
                    alt="Conference"
                  />
                }
                date='Apr 1 - 1 min read'
                title='Speaking about MDIP at the Luxembourg European Digital Health Conference 2025 #europeandigitalhealthtechconference'
                description="It was a great to be able to introduce our MDIP project and the support we have from NGI..."
              />
            </Link>
          </div>

        </div>


        </div>
      </section>
    </>
  );
}
