"use client";
import PostWrapper from "@/components/landing/post-wrapper";

export default function BlogPost3() {
  return (
    <>
      <section className="my-8 p-6 w-full bg-white/85 shadow-md items-center">
        <PostWrapper>
          <h2 className="text-xl md:text-2xl lg:text-2xl text-sky-500 font-semibold mt-2 mb-4">
            Speaking about MDIP at the Luxembourg European Digital Health Conference 2025 #europeandigitalhealthtechconference
          </h2>
          <img
            src="/assets/blog/conference.jpg"
            alt="pills"
            width={600}
            className="my-4"
          />
          <div className="space-y-2">
              <p className="section-p">
                It was a great to be able to introduce our MDIP project and the support we have from 
                NGI Sargasso for this project. Looking forward to communicating more frequently in the 
                future as we begin to grapple with the data interoperability!
              </p>
          </div>
        </PostWrapper>
      </section>
    </>
  );
}
