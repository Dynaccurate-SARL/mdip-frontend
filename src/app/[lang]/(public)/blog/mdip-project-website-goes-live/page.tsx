"use client";

import PostWrapper from "@/components/landing/post-wrapper";

export default function BlogPost2() {

  return (
    <>
      <section className="my-8 p-6 w-full bg-white/85 shadow-md items-center">
        <div className="flex justify-center">
          <PostWrapper>
            <h2 className="text-xl md:text-2xl lg:text-2xl text-sky-500 font-semibold mt-2 mb-4">
              MDIP Project Website goes live!
            </h2>
            <img
              src="/assets/blog/screenshot.png"
              alt="pills"
              width={600}
              className="my-4"
            />
            <div className="space-y-2">
                <p className="section-p">
                  Delighted to have kicked-off our NGI Sargasso project with our new project website. 
                  Behind the scenes we're already gathering lots of medications data from across the EU,
                  Canada, UK and USA, all of which will be uploaded to our platform, along with 
                  pharmacogenomic information from our partners @pillcheck! @Veronika Litinski  
                  @NGISargasso @luxinnovation #NGISargasso #InternetOfHumans 
                </p>
            </div>
          </PostWrapper>
        </div>
      </section>
    </>
  );
}
