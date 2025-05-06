"use client";
import PostWrapper from "@/components/landing/post-wrapper";

export default function BlogPost6() {
  return (
    <>
      <section className="my-8 p-6 w-full bg-white/85 shadow-md items-center">
        <PostWrapper>
          <h2 className="text-xl md:text-2xl lg:text-2xl text-sky-500 font-semibold mt-2 mb-4">
            A little bit more on what we are doing...
          </h2>
          <img
            src="/assets/blog/doing.jpg"
            alt="pills"
            width={600}
            className="my-4"
          />
          <div className="space-y-2">
            <p className="section-p">
              Check out our latest section of the website, where we discuss pharmacogenomics and how 
              it can impact the type of medications you take.
            </p>
            <p className="section-p">
              If you want to know a little bit more about what we are doing, specifically the technologies 
              in scope and why, check out our latest website update{" "}
              <a
                href="http://sargasso.private.dynaccurate.com/en/technologies/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sky-500 underline"
              >
                here
              </a>.
            </p>
          </div>
        </PostWrapper>
      </section>
    </>
  );
}
