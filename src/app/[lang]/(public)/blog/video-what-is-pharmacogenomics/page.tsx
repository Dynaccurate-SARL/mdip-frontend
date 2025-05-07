"use client";
import PostWrapper from "@/components/landing/post-wrapper";

export default function BlogPost5() {
  return (
    <>
      <section className="my-8 p-6 w-full bg-white/85 shadow-md items-center">
        <PostWrapper>
          <h2 className="text-xl md:text-2xl lg:text-2xl text-sky-500 font-semibold mt-2 mb-4">
            Video: What is Pharmacogenomics?
          </h2>
          <img
            src="/assets/blog/pharmaco.jpg"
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
                A quick video under 3 minutes to get you up to speed on what is Pharmacogenomics. 
                This is a companion video to our longer article here:{" "}
                <a
                href="http://sargasso.private.dynaccurate.com/en/pharmacogenomics"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sky-500 underline"
                >
                Pharmacogenomics | MDIP
                </a>
              </p>
              <div>
                <iframe
                  src="https://video.wixstatic.com/video/0a4725_068c91dd8ebb4c28a6039e4e1493a756/1080p/mp4/file.mp4"
                  allowFullScreen
                  className="w-full h-[200px] md:h-[338px] md:mt-8"
                />
              </div>
            </div>
        </PostWrapper>
      </section>
    </>
  );
}
