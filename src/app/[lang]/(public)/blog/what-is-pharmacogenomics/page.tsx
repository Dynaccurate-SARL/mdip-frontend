"use client";
import PostWrapper from "@/components/landing/post-wrapper";

export default function BlogPost4() {
  return (
    <>
      <section className="my-8 p-6 w-full bg-white/85 shadow-md items-center">
        <PostWrapper>
          <h2 className="text-xl md:text-2xl lg:text-2xl text-sky-500 font-semibold mt-2 mb-4">
            What is Pharmacogenomics?
          </h2>
          <img
            src="/assets/blog/pharmacogenomics.jpg"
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
              Full article here:{" "}
              <a
                href="http://sargasso.private.dynaccurate.com/en/pharmacogenomics"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sky-500 underline"
              >
                Pharmacogenomics | MDIP
              </a>
            </p>
          </div>
        </PostWrapper>
      </section>
    </>
  );
}
