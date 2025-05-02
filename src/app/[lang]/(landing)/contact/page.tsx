"use client"
import { PageFC } from "@/components/landing/page-component";
import ContactUs from "@/components/landing/contact-us";

export default function ContactUsPage() {

  
  return (
    <>
      <PageFC className="items-center">
        <div className="flex flex-col w-full max-w-6xl gap-y-4">
          <ContactUs />
        </div>
      </PageFC>

    </>
  );
}

