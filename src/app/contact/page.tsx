import { Metadata } from "next";
import ContactForm from "./contact-form";

export const metadata: Metadata = {
  title: "Contact Us | AquaSoft RO Water Plant Solutions",
  description: "Contact AquaSoft for reliable RO Mineral Water Plants, water purification solutions, product inquiries and expert assistance.",
};

export default function Contact() {
  return (
    <section id="enquiry" className="bg-[#F3F3F3] py-16">
      <div className="text-center mb-10">
        <h1 className="font-bold text-[32px]">Contact Us</h1>
      </div>
      <div className="container">
        <div className="grid grid-cols-12 gap-5">
          <div className="col-span-12 md:col-span-6 flex flex-col justify-start gap-4">
            <div className="flex border-[4px] text-center justify-center items-center rounded-[50px] p-4 min-h-[76px] border-[#075985] bg-[#FAFAFA]">
              <img
                src="/images/loliop.png"
                className="w-[25px] mr-3 flex-shrink-0"
                alt="icon"
              />
              <p>Location Belauha Bazar Gorakhpur</p>
            </div>
            <div className="flex border-[4px] text-center justify-center items-center rounded-[50px] p-4 min-h-[76px] border-[#075985] bg-[#FAFAFA]">
              <img
                src="/images/call.png"
                className="w-[25px] mr-10 flex-shrink-0"
                alt="icon"
              />
              <p>Phone: +91 7991915131</p>
            </div>
            <div className="flex border-[4px] text-center justify-center items-center rounded-[50px] p-4 min-h-[76px] border-[#075985] bg-[#FAFAFA]">
              <img
                src="/images/email.png"
                className="w-[25px] mr-5 flex-shrink-0"
                alt="icon"
              />
              <p>Email- aryansrivastav2121@gmail.com</p>
            </div>
            <div className="flex border-[4px] text-center justify-center items-center rounded-[50px] p-4 min-h-[76px] border-[#075985] bg-[#FAFAFA]">
              <img
                src="/images/watch.png"
                className="w-[25px] mr-5 flex-shrink-0"
                alt="icon"
              />
              <p>Working Hours: Mon–Sat, 9 AM – 7 PM</p>
            </div>
          </div>
          {/*form*/}
          <div className="col-span-12 md:col-span-6">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
