"use client";
import PostWrapper from "@/components/landing/post-wrapper";

export default function BlogPost7() {
  return (
    <>
      <section className="my-8 p-6 w-full bg-white/85 shadow-md items-center">
        <PostWrapper>
          <h2 className="text-xl md:text-2xl lg:text-2xl text-sky-500 font-semibold mt-2 mb-4">
            New Video!: Semantic Interoperability
          </h2>
          <div className="space-y-2">
            <p className="section-p">
              Another video in our series. This week, we look at Semantic Interoperability. In order to 
              find medications which may have pharmacogenomic impacts, we need to be able to find which 
              medications have the same active ingredients. This is not easy unless you achieve Semantic 
              Interoperability. In this video, we explain what Semantic Interoperability is.
            </p>
          </div>
        </PostWrapper>
      </section>
    </>
  );
}
