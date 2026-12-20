import Card from "@/components/card/page"
import ScrollLink from "@/components/scrollLink/page";
import WhatWeOffer from "@/components/whatWeOffer/page";
import Process from "./process/page"
import Enquiry from "./contact/page"
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "RO Mineral Water Plant | Best Water In India ",
  description: "AquaSoft offers quality RO Mineral Water Plants and advanced water purification solutions",
};

export default function Home() {
  return (
    <>
      {/*hero Section*/}
      <div className="bg-[#F3F3F3] w-full pt-[130px] md:pt-[140px]">
        <div className="container mt-10 md:mt-16 grid grid-cols-12 gap-5 md:gap-10">
          <div className="col-span-12 lg:col-span-6 lg:mt-0">
            <div className="mb-15 inline-block bg-[#075985]/10 border border-[#075985]/20 px-3.5 py-1 rounded-full">
              <p className="text-[#075985] font-semibold text-xs sm:text-sm tracking-wide ">
                💧 Premium Water Purification & Supply
              </p>
            </div>
            <h1 className="text-[#414141] text-[clamp(30px,7.5vw,37px)] md:text-[50px] lg:text-[60px] font-bold leading-tight w-full">
              Pure Water, <span className="text-[#075985]">Pure Life</span>
            </h1>
            <p className="text-[#414141] mt-3 leading-relaxed">
              Delivering clean, safe, and refreshing water to your community. Our state-of-the-art purification plants utilize advanced RO, UV, and ozonation technologies to ensure every drop meets the highest standards of purity, health, and great taste for homes, offices, and businesses.
            </p>
            <div className="flex items-center gap-3 sm:gap-4 mt-6">
              <ScrollLink href="#enquiry" className="animate-bounce bg-[#075985] px-3 sm:px-4 py-1.5 sm:py-2 rounded-[10px] sm:rounded-[13px] w-[120px] sm:w-[160px] h-[32px] sm:h-[40px] flex items-center justify-center text-[#EFEFEF] text-[10px] sm:text-sm border-2 sm:border-3 border-[#608D11] whitespace-nowrap">
                ENQUIRE NOW
              </ScrollLink>
              <button className="bg-transparent border-2 border-sky-800 px-3 sm:px-4 py-1.5 sm:py-2 rounded-[10px] sm:rounded-[13px] w-[120px] sm:w-[160px] h-[32px] sm:h-[40px] flex items-center justify-center text-[#414141] text-[10px] sm:text-sm hover:bg-sky-800 hover:text-white whitespace-nowrap">
                LEARN MORE
              </button>
            </div>
          </div>
          <div className="col-span-12 lg:col-span-6 flex justify-center items-center">
            <img src="/images/heropic.png"alt="RO Mineral Water Plant and Water Purification System by AquaSoft" className="w-[70%] h-auto object-contain" />
          </div>
        </div>
      </div>
      {/*about Section*/}
      <div id="about" className="container mt-10">
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 lg:col-span-6">
            <img src="/images/aboutuspic.png" alt="About AquaSoft - RO Water Purification Plant and Mineral Water Solutions" className="w-full lg:w-[90%] h-auto object-contain" /></div>
          <div className="col-span-12 lg:col-span-6 flex flex-col justify-center">
            <div className="flex items-center">
              <p className="text-[#075985] font-bold">OUR STORY</p>
              <hr className="w-15 border-[2px] border-[#608D11] ml-3" />
            </div>
            <p className="mt-5">AquaPure Water Plant, established in 2015, is <span className="font-bold">Located Belauha Bazaar, Gorakhpur, Uttar Pradesh.
              Founded by  Director: Mr. Rajesh Verma,</span> our mission is to provide high-quality purified water that
              meets international safety standards. We combine advanced filtration technology with eco-friendly
              practices to ensure every drop is safe, healthy, and refreshing.</p>
          </div>
        </div>
      </div>
      {/*why us*/}
      <div id="why-us" className="bg-[#F3F3F3] mt-10">
        <div className="flex items-center justify-center text-center pt-20">
          <p className="font-bold">WHY AquaPure</p>
          <hr className="w-15 border-[2px] border-[#608D11] ml-3" />
        </div>
        <div className="container mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 pb-20">
          <Card
            icon="/images/pic2.png" title="Purified Drinking Water Supply" des="Safe and hygienic water for homes and offices" />
          <Card
            icon="/images/pic4.png" title="Bulk Water Delivery" des="Large-scale supply for schools, hospitals, and industries" />
          <Card
            icon="/images/pic3.png" title="Custom Packaging" des="Bottled water solutions with private labeling" />
          <Card
            icon="/images/pic1.png" title="Quality Testing" des="Regular lab checks to maintain purity standards" />
        </div>
      </div>
      {/*WHAT WE OFFER*/}
      <section id="what-we-offer" className="bg-[#F3F3F3]">
        <div className="flex items-center justify-center text-center pt-10">
          <p className="font-bold">WHAT WE OFFER</p>
          <hr className="w-15 border-[2px] border-[#608D11] ml-3" />
        </div>
        <div className="flex flex-col items-center justify-center text-center pb-20">
          <p className="font-bold pt-16 text-3xl"><i><span className="text-[#075985]">Water Solutions</span> <br />for Every Need </i></p>
          <p className="text-[#414141] mt-4 max-w-xl px-4">Providing advanced filtration, purification, and bottling solutions tailored to deliver safe, clean, and refreshing water for every residential and commercial requirement.</p>
        </div>
        <div className="container my-10 grid grid-cols-12 gap-5">
          <div className="col-span-12 sm:col-span-6 lg:col-span-3 flex justify-center">
            <WhatWeOffer icon="/images/icon2.png" title="Modern RO &UV" des="Advanced multi-stage purification units for crystal clear, safe water." />
          </div>
          <div className="col-span-12 sm:col-span-6 lg:col-span-3 flex justify-center">
            <WhatWeOffer icon="/images/icon3.png" title="Automated" des="High-speed automated bottling plant ensuring hygienic packaging." /></div>
          <div className="col-span-12 sm:col-span-6 lg:col-span-3 flex justify-center">
            <WhatWeOffer icon="/images/icon1.png" title="Eco-friendly" des="Sustainable green practices preserving natural water resources." /></div>
          <div className="col-span-12 sm:col-span-6 lg:col-span-3 flex justify-center">
            <WhatWeOffer icon="/images/icon4.png" title="Quality Control" des="Rigorous laboratory testing maintaining strict purity standards." /></div>
        </div>
      </section>
      <Process/>
      <Enquiry/>
    </>
  )
}
