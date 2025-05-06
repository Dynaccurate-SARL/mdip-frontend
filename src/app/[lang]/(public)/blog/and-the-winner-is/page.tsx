"use client";
import PostWrapper from "@/components/landing/post-wrapper";

export default function BlogPost8() {
  return (
    <>
      <section className="my-8 p-6 w-full bg-white/85 shadow-md items-center">
        <PostWrapper>
          <h2 className="text-xl md:text-2xl lg:text-2xl text-sky-500 font-semibold mt-2 mb-4">
            And the winner is... 
          </h2>
          <img
            src="/assets/blog/pills.jpg"
            alt="pills"
            width={600}
            className="my-4"
          />
          <div className="space-y-2">
            <p className="section-p">
              The Czech State Institute for Drug Control (
              <a
              href="https://sukl.gov.cz/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sky-500 underline"
              >
                STÁTNÍ ÚSTAV PRO KONTROLU LÉČIV
              </a>
              ) for being the first medicines agency within the EU to respond to our request for their local medications index :-D 
            </p>
            <p className="section-p">
              In fact the SUKL has a very mature Open Data portal where they share all of their extant medications data with the public. 
            </p>
            <p className="section-p">
              In a very professional and welcome email we received the following information:
            </p>
            <ul className="list-disc pl-5 text-sm md:text-base text-justify text-gray-700 ml-8">
                <li>
                  All Opendata published by State Institute for Drug Control is available here:{" "}
                  <a
                    href="https://opendata.sukl.cz/?q=katalog-otevrenych-dat"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sky-500 underline"
                  >
                  https://opendata.sukl.cz/?q=katalog-otevrenych-dat
                  </a>
                </li>
                <li>
                  The data on medicines in csv format is available here:{" "}
                  <a
                    href="https://opendata.sukl.cz/?q=katalog/databaze-lecivych-pripravku-dlp"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sky-500 underline"
                  >
                  https://opendata.sukl.cz/?q=katalog/databaze-lecivych-pripravku-dlp
                  </a>
                </li>
                <li>
                  An API that provides data in json format in the same scope as Opendata is available here:{" "}
                  <a
                    href="https://prehledy.sukl.cz/docs/?url=/dlp.api.json#/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sky-500 underline"
                  >
                  https://prehledy.sukl.cz/docs/?url=/dlp.api.json#/
                  </a>
                </li>
              </ul>
              <p className="section-p">
                Of course we know that across the European Union, different agencies have different levels 
                of data maturity, but we can say that the above is showing a lot of best practices which we encourage.
              </p>
          </div>
        </PostWrapper>
      </section>
    </>
  );
}
